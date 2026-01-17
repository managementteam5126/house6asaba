// ===== BOOKING FORM FUNCTIONS =====

// Room prices (EXACTLY as on website)
const ROOM_PRICES = {
    'executive': 40000,
    'deluxe': 35000,
    'standard': 30000,
    'bedroom': 150000,
    'suite': 35000
};

// Room names (EXACTLY as on website)
const ROOM_NAMES = {
    'executive': 'Executive Room',
    'deluxe': 'Deluxe Room',
    'standard': 'Standard Room',
    'bedroom': '2 Bedroom Apartments with the Two Rooms',
    'suite': '2 Suite'
};

// Initialize booking form
function initBookingForm() {
    const bookingForm = document.getElementById('booking-form');
    if (!bookingForm) return;
    
    // Set up date pickers
    setupDatePickers();
    
    // Set up room type change handler
    const roomTypeSelect = document.getElementById('room-type');
    if (roomTypeSelect) {
        roomTypeSelect.addEventListener('change', updateBookingSummary);
    }
    
    // Set up date change handlers
    const checkinInput = document.getElementById('checkin');
    const checkoutInput = document.getElementById('checkout');
    
    if (checkinInput) {
        checkinInput.addEventListener('change', updateNightsAndSummary);
    }
    
    if (checkoutInput) {
        checkoutInput.addEventListener('change', updateNightsAndSummary);
    }
    
    // Set up form submission
    bookingForm.addEventListener('submit', handleBookingSubmit);
    
    // Initial update
    updateBookingSummary();
}

// Set up date pickers with validation
function setupDatePickers() {
    const today = new Date().toISOString().split('T')[0];
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');
    
    // Set min dates
    if (checkin) {
        checkin.min = today;
        if (!checkin.value) {
            checkin.value = today;
        }
    }
    
    if (checkout) {
        const tomorrow = new Date();
        tomorrow.setDate(tomorrow.getDate() + 1);
        const tomorrowStr = tomorrow.toISOString().split('T')[0];
        
        checkout.min = today;
        if (!checkout.value) {
            checkout.value = tomorrowStr;
        }
    }
    
    // Update checkout min when checkin changes
    if (checkin && checkout) {
        checkin.addEventListener('change', function() {
            checkout.min = this.value;
            if (checkout.value < this.value) {
                checkout.value = this.value;
            }
        });
    }
}

// Calculate number of nights
function calculateNights() {
    const checkin = document.getElementById('checkin');
    const checkout = document.getElementById('checkout');
    
    if (!checkin || !checkout || !checkin.value || !checkout.value) {
        return 1;
    }
    
    const checkinDate = new Date(checkin.value);
    const checkoutDate = new Date(checkout.value);
    
    // Ensure checkout is after checkin
    if (checkoutDate <= checkinDate) {
        const nextDay = new Date(checkinDate);
        nextDay.setDate(nextDay.getDate() + 1);
        checkout.value = nextDay.toISOString().split('T')[0];
        return 1;
    }
    
    const diffTime = checkoutDate - checkinDate;
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    return diffDays > 0 ? diffDays : 1;
}

// Update nights display
function updateNightsAndSummary() {
    const nights = calculateNights();
    const nightsInput = document.getElementById('nights');
    const summaryNights = document.getElementById('summary-nights');
    
    if (nightsInput) nightsInput.value = nights;
    if (summaryNights) summaryNights.textContent = nights;
    
    updateBookingSummary();
}

// Update booking summary with prices
function updateBookingSummary() {
    const roomTypeSelect = document.getElementById('room-type');
    if (!roomTypeSelect) return;
    
    const roomType = roomTypeSelect.value;
    const price = ROOM_PRICES[roomType] || 40000;
    const roomName = ROOM_NAMES[roomType] || 'Executive Room';
    const nights = calculateNights();
    const total = price * nights;
    
    // Update display
    const selectedRoomName = document.getElementById('selected-room-name');
    const pricePerNight = document.getElementById('price-per-night');
    const totalPrice = document.getElementById('total-price');
    const totalAmount = document.getElementById('total-amount');
    
    if (selectedRoomName) selectedRoomName.textContent = roomName;
    if (pricePerNight) pricePerNight.textContent = formatNaira(price);
    if (totalPrice) totalPrice.textContent = formatNaira(total);
    if (totalAmount) totalAmount.value = total;
}

// Format Nigerian Naira
function formatNaira(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

// Handle booking form submission
function handleBookingSubmit(e) {
    e.preventDefault();
    
    // Collect form data
    const formData = {
        roomType: document.getElementById('room-type').value,
        roomName: ROOM_NAMES[document.getElementById('room-type').value],
        checkin: document.getElementById('checkin').value,
        checkout: document.getElementById('checkout').value,
        nights: document.getElementById('nights').value,
        adults: document.getElementById('adults').value,
        children: document.getElementById('children').value,
        securityNeeds: document.getElementById('security-needs').value,
        specialRequests: document.getElementById('special-requests').value,
        totalAmount: document.getElementById('total-amount').value
    };
    
    // Format dates
    const checkinDate = new Date(formData.checkin);
    const checkoutDate = new Date(formData.checkout);
    const formattedCheckin = checkinDate.toLocaleDateString('en-NG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    const formattedCheckout = checkoutDate.toLocaleDateString('en-NG', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric'
    });
    
    // Create email content
    const subject = `Booking Request - House 6 Hotel - ${formData.roomName}`;
    
    const body = `HOUSE 6 HOTEL & APARTMENTS - BOOKING REQUEST

Booking Details:
----------------
Room Type: ${formData.roomName}
Check-in Date: ${formattedCheckin}
Check-out Date: ${formattedCheckout}
Number of Nights: ${formData.nights}
Number of Adults: ${formData.adults}
Number of Children: ${formData.children}
Security Needs: ${formData.securityNeeds}

Special Requests:
${formData.specialRequests || 'None'}

Price Summary:
--------------
Price per night: ${formatNaira(parseInt(formData.totalAmount) / parseInt(formData.nights))}
Total Amount: ${formatNaira(parseInt(formData.totalAmount))}

Guest Information:
------------------
Name: [Please enter your full name]
Email: [Please enter your email]
Phone: [Please enter your phone number]

Please reply to this email to confirm your booking or call us at:
📞 Primary: +234 803 840 7758
📞 Reception: 0916 367 7368
📞 +234 802 557 5600 

Address: Number 6, Donald Ochei Avenue, Off Cabinet Road, behind the SSG, Asaba, Delta State

Thank you for choosing House 6 Hotel & Apartments!`;
    
    // Open email client
    const mailtoLink = `mailto:felody20@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.location.href = mailtoLink;
    
    // Show confirmation message
    alert('Your email client will open with your booking details. Please fill in your information and send to complete your booking request.');
}

// Initialize when page loads 
document.addEventListener('DOMContentLoaded', function() {
    initBookingForm();
    

<div style="margin-top: 30px; padding: 20px; background: var(--light-bg); border-radius: 8px; border: 1px solid var(--accent-gold);">
    <h4 style="color: var(--primary-blue); margin-bottom: 15px; text-align: center;">Corporate Payment Details</h4>
    <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 15px; margin-top: 15px;">
        <div style="padding: 15px; background: var(--white); border-radius: 5px;">
            <p style="font-weight: 600; color: var(--primary-blue);">🏦 Bank Details</p>
            <p style="margin-top: 5px; font-size: 14px;">
                <strong>Account:</strong> GLH GLOBAL WORLD - Three<br>
                <strong>Number:</strong> 4990386934<br>
                <strong>Bank:</strong> Moniepoint
            </p>
        </div>
        <div style="padding: 15px; background: var(--white); border-radius: 5px;">
            <p style="font-weight: 600; color: var(--primary-blue);">📱 Receipt Submission</p>
            <p style="margin-top: 5px; font-size: 14px;">
                Send payment receipts to:<br>
                <strong>WhatsApp:</strong> +234 803 840 7758
            </p>
        </div>
        <div style="padding: 15px; background: var(--white); border-radius: 5px;">
            <p style="font-weight: 600; color: var(--primary-blue);">🧾 Invoice Process</p>
            <p style="margin-top: 5px; font-size: 14px;">
                Corporate invoices provided upon request<br>
                Payment terms: 7-14 days<br>
                Electronic receipts available
            </p>
        </div>
    </div>
</div>
});
