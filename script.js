// Navigation functionality
document.addEventListener('DOMContentLoaded', function() {
    // Set active navigation pill based on current page
    setActiveNavigation();
    
    // Add smooth scroll behavior
    addSmoothScroll();
    
    // Add card hover effects
    addCardHoverEffects();
    
    // Add button click handlers
    addButtonHandlers();
    
    // Add intersection observer for animations
    addScrollAnimations();
});

// Set active navigation pill
function setActiveNavigation() {
    const currentPath = window.location.pathname;
    const navPills = document.querySelectorAll('.nav-pill');
    
    navPills.forEach(pill => {
        pill.classList.remove('active');
        
        const href = pill.getAttribute('href');
        if (currentPath.includes(href) || 
            (currentPath.endsWith('/') && href === 'index.html') ||
            (currentPath.endsWith('portfolio') && href === 'index.html')) {
            pill.classList.add('active');
        }
    });
}

// Add smooth scroll behavior
function addSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Add card hover effects
function addCardHoverEffects() {
    const cards = document.querySelectorAll('.card, .project-card, .timeline-card');
    
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-8px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
}

// Add button click handlers
function addButtonHandlers() {
    // Resume button
    const resumeBtn = document.querySelector('.btn-primary');
    if (resumeBtn && resumeBtn.textContent.includes('Resume')) {
        resumeBtn.addEventListener('click', function() {
            // Create a simple resume modal or download
            showResumeModal();
        });
    }
    
    // Contact button
    const contactBtn = document.querySelector('.btn-secondary');
    if (contactBtn && contactBtn.textContent.includes('Contact')) {
        contactBtn.addEventListener('click', function() {
            showContactModal();
        });
    }
    
    // Social media buttons
    const socialIcons = document.querySelectorAll('.social-icon');
    socialIcons.forEach(icon => {
        icon.addEventListener('click', function(e) {
            // Add ripple effect
            createRipple(e, this);
        });
    });
}

// Show resume modal
function showResumeModal() {
    const modal = createModal('Resume', `
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-file-pdf" style="font-size: 3rem; color: #666; margin-bottom: 1rem;"></i>
            <p style="margin-bottom: 2rem; color: #ccc;">Download my resume to learn more about my experience and skills.</p>
            <button onclick="downloadResume()" class="btn btn-primary" style="margin-right: 1rem;">
                <i class="fas fa-download"></i> Download PDF
            </button>
            <button onclick="viewResume()" class="btn btn-secondary">
                <i class="fas fa-eye"></i> View Online
            </button>
        </div>
    `);
    document.body.appendChild(modal);
}

// Show contact modal
function showContactModal() {
    const modal = createModal('Get in Touch', `
        <div style="padding: 2rem;">
            <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; color: #ccc;">Email</label>
                <input type="email" placeholder="your.email@example.com" style="width: 100%; padding: 0.75rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; color: white;">
            </div>
            <div style="margin-bottom: 1.5rem;">
                <label style="display: block; margin-bottom: 0.5rem; color: #ccc;">Message</label>
                <textarea placeholder="Your message..." rows="4" style="width: 100%; padding: 0.75rem; background: rgba(255,255,255,0.1); border: 1px solid rgba(255,255,255,0.2); border-radius: 8px; color: white; resize: vertical;"></textarea>
            </div>
            <button onclick="sendMessage()" class="btn btn-primary" style="width: 100%;">
                <i class="fas fa-paper-plane"></i> Send Message
            </button>
        </div>
    `);
    document.body.appendChild(modal);
}

// Create modal element
function createModal(title, content) {
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1000;
        backdrop-filter: blur(5px);
    `;
    
    modal.innerHTML = `
        <div style="background: #111; border-radius: 20px; padding: 2rem; max-width: 500px; width: 90%; border: 1px solid rgba(255,255,255,0.1); position: relative;">
            <button onclick="this.closest('div[style*=fixed]').remove()" style="position: absolute; top: 1rem; right: 1rem; background: none; border: none; color: #666; font-size: 1.5rem; cursor: pointer;">
                <i class="fas fa-times"></i>
            </button>
            <h2 style="margin-bottom: 1.5rem; color: white;">${title}</h2>
            ${content}
        </div>
    `;
    
    // Close modal on background click
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.remove();
        }
    });
    
    return modal;
}

// Download resume function
function downloadResume() {
    // Create a sample resume download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent('Sample Resume Content\n\nThis would be your actual resume content.');
    link.download = 'resume.txt';
    link.click();
}

// View resume function
function viewResume() {
    window.open('#', '_blank');
}

// Send message function
function sendMessage() {
    // Show success message
    const modal = document.querySelector('div[style*="fixed"]');
    if (modal) {
        modal.innerHTML = `
            <div style="background: #111; border-radius: 20px; padding: 2rem; max-width: 400px; width: 90%; text-align: center; border: 1px solid rgba(255,255,255,0.1);">
                <i class="fas fa-check-circle" style="font-size: 3rem; color: #4CAF50; margin-bottom: 1rem;"></i>
                <h3 style="color: white; margin-bottom: 1rem;">Message Sent!</h3>
                <p style="color: #ccc; margin-bottom: 2rem;">Thank you for reaching out. I'll get back to you soon.</p>
                <button onclick="this.closest('div[style*=fixed]').remove()" class="btn btn-primary">Close</button>
            </div>
        `;
        
        setTimeout(() => {
            if (modal.parentNode) {
                modal.remove();
            }
        }, 3000);
    }
}

// Create ripple effect
function createRipple(event, element) {
    const ripple = document.createElement('span');
    const rect = element.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = event.clientX - rect.left - size / 2;
    const y = event.clientY - rect.top - size / 2;
    
    ripple.style.cssText = `
        position: absolute;
        width: ${size}px;
        height: ${size}px;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.3);
        left: ${x}px;
        top: ${y}px;
        pointer-events: none;
        transform: scale(0);
        animation: ripple 0.6s ease-out;
    `;
    
    element.style.position = 'relative';
    element.style.overflow = 'hidden';
    element.appendChild(ripple);
    
    setTimeout(() => {
        ripple.remove();
    }, 600);
}

// Add scroll animations
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe all cards and timeline items
    const animatedElements = document.querySelectorAll('.card, .project-card, .timeline-item, .highlight-card');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

// Add CSS for ripple animation
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style);

// Add typing effect for name heading
function addTypingEffect() {
    const nameHeading = document.querySelector('.name-heading');
    if (nameHeading) {
        const text = nameHeading.textContent;
        nameHeading.textContent = '';
        let index = 0;
        
        function type() {
            if (index < text.length) {
                nameHeading.textContent += text.charAt(index);
                index++;
                setTimeout(type, 100);
            }
        }
        
        setTimeout(type, 500);
    }
}

// Initialize typing effect on dashboard
if (window.location.pathname.includes('index.html') || window.location.pathname.endsWith('/')) {
    addTypingEffect();
}

// Add parallax effect to highlights cards
function addParallaxEffect() {
    const highlightsStack = document.querySelector('.highlights-stack');
    if (highlightsStack) {
        document.addEventListener('mousemove', (e) => {
            const cards = highlightsStack.querySelectorAll('.highlight-card');
            const x = (e.clientX / window.innerWidth - 0.5) * 20;
            const y = (e.clientY / window.innerHeight - 0.5) * 20;
            
            cards.forEach((card, index) => {
                const factor = (index + 1) * 0.5;
                card.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });
    }
}

// Initialize parallax effect
addParallaxEffect();

// Add smooth page transitions
document.addEventListener('click', function(e) {
    if (e.target.classList.contains('nav-pill')) {
        e.preventDefault();
        const href = e.target.getAttribute('href');
        
        // Add fade out effect
        document.body.style.opacity = '0';
        document.body.style.transition = 'opacity 0.3s ease';
        
        setTimeout(() => {
            window.location.href = href;
        }, 300);
    }
});
