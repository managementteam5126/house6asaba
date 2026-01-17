// ===== MAIN HOTEL FUNCTIONS =====

// Image error handling
function handleImageError(imgElement) {
    console.log('Image failed to load:', imgElement.src);
    
    const roomType = imgElement.getAttribute('data-room-type') || 'Hotel Room';
    
    // Use Unsplash placeholder based on room type
    const placeholders = {
        'Standard Room': 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80',
        'Deluxe Room': 'https://images.unsplash.com/photo-1590490360182-c33d57733427?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80',
        'Executive Room': 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80',
        '2 Bedroom Apartments with the Two Rooms': 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80',
        '2 Suite': 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80'
    };
    
    imgElement.src = placeholders[roomType] || 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?ixlib=rb-1.2.1&auto=format&fit=crop&w=400&h=300&q=80';
    imgElement.alt = roomType + ' - House 6 Hotel';
}

// ===== VIDEO CONTROLS =====
function playPauseVideo() {
    const video = document.getElementById('hotel-video');
    if (video) {
        if (video.paused) {
            video.play();
        } else {
            video.pause();
        }
    }
}

function muteUnmuteVideo() {
    const video = document.getElementById('hotel-video');
    if (video) {
        video.muted = !video.muted;
    }
}

function openFullscreen() {
    const video = document.getElementById('hotel-video');
    if (video) {
        if (video.requestFullscreen) {
            video.requestFullscreen();
        } else if (video.webkitRequestFullscreen) {
            video.webkitRequestFullscreen();
        } else if (video.msRequestFullscreen) {
            video.msRequestFullscreen();
        }
    }
}

// Initialize security status animation
function initSecurityStatus() {
    const statusDot = document.querySelector('.status-dot');
    if (statusDot) {
        setInterval(() => {
            statusDot.style.opacity = statusDot.style.opacity === '0.5' ? '1' : '0.5';
        }, 2000);
    }
}

// Format Nigerian currency
function formatNaira(amount) {
    return '₦' + amount.toLocaleString('en-NG');
}

// Initialize everything when page loads
document.addEventListener('DOMContentLoaded', function() {
    console.log('House 6 Hotel & Apartments - All systems ready');
    
    // Initialize security status
    initSecurityStatus();
    
    // Fix any broken images
    const images = document.querySelectorAll('img[onerror*="handleImageError"]');
    images.forEach(img => {
        const imgTest = new Image();
        imgTest.src = img.src;
        imgTest.onerror = function() {
            handleImageError(img);
        };
    });
    
    // Set current year in footer if exists
    const currentYear = new Date().getFullYear();
    const yearElements = document.querySelectorAll('.current-year');
    yearElements.forEach(el => {
        el.textContent = currentYear;
    });
    
    // Mobile menu toggle (if needed)
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', function() {
            document.body.classList.toggle('menu-open');
        });
    }
    
    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#') {
                e.preventDefault();
                const targetElement = document.querySelector(href);
                if (targetElement) {
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });
                }
            }// Payment instructions modal
function showPaymentInstructions() {
    const modalHTML = `
        <div style="position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.7); z-index: 2000; display: flex; align-items: center; justify-content: center; padding: 20px;">
            <div style="background: white; padding: 30px; border-radius: 12px; max-width: 500px; width: 100%; max-height: 80vh; overflow-y: auto;">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px;">
                    <h3 style="color: var(--primary-blue); margin: 0;">Payment Instructions</h3>
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background: none; border: none; font-size: 24px; cursor: pointer; color: var(--gray);">&times;</button>
                </div>
                
                <div style="margin-bottom: 20px; padding: 15px; background: #f8f9fa; border-radius: 8px;">
                    <h4 style="color: var(--primary-blue); margin-bottom: 10px;">Bank Transfer Details</h4>
                    <p><strong>Account Name:</strong> GLH GLOBAL WORLD - Three</p>
                    <p><strong>Account Number:</strong> 4990386934</p>
                    <p><strong>Bank Name:</strong> Moniepoint</p>
                </div>
                
                <div style="margin-bottom: 20px;">
                    <h4 style="color: var(--primary-blue); margin-bottom: 10px;">Important Notes</h4>
                    <ol style="padding-left: 20px; margin: 10px 0;">
                        <li>Use your booking reference or name as payment reference</li>
                        <li>Send payment receipt to WhatsApp: +234 803 840 7758</li>
                        <li>Booking is confirmed only after receipt verification</li>
                        <li>Allow 1-2 hours for payment confirmation during business hours</li>
                    </ol>
                </div>
                
                <div style="text-align: center; margin-top: 20px;">
                    <button onclick="this.parentElement.parentElement.parentElement.remove()" style="background: var(--accent-gold); color: white; border: none; padding: 10px 30px; border-radius: 6px; cursor: pointer; font-weight: bold;">
                        Close
                    </button>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', modalHTML);
}
        });
    });
});