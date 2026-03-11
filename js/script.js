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
    
    // Add typing effect for name heading
    addTypingEffect();
    
    // Handle responsive navigation
    handleResponsiveNavigation();
    
    // Handle window resize
    handleWindowResize();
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

// Add card hover effects - DISABLED
function addCardHoverEffects() {
    // Function disabled to prevent unwanted hover animations
    return;
}

// Add button click handlers
function addButtonHandlers() {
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
function downloadResume() {
    // Create a simple resume download
    const link = document.createElement('a');
    link.href = 'data:text/plain;charset=utf-8,' + encodeURIComponent(`Mahek Jabeen - Resume
    
Computer Science Engineering Student (2023-2027)
Full-Stack Developer | AI & Generative AI Enthusiast

EDUCATION
• Computer Science Engineering (2023-2027)
• Focus on scalable systems and AI applications

SKILLS
Frontend: React, Tailwind CSS, JavaScript
Backend: Spring Boot, Node.js, Express, Flask
Database: MySQL, MongoDB, Firebase
AI & Cloud: OpenAI API, Generative AI, Oracle Cloud, AWS
Tools: Git, GitHub, Postman, Maven

PROJECTS
• CrediFlow - Full-stack loan eligibility system
• FoodXpress - MERN food delivery platform
• AI Code Review Assistant - AI-powered code analysis
• AI Course Builder - Personalized learning platform

EXPERIENCE
• Internshala Student Partner (2025)
• Networking Cloud Intern - EduSkills (2024)
• Data Automation Intern - Central Institute of Tool Design (2024)
• Campus Ambassador - DevTown (2023)

CONTACT
Email: mahekjabeen07@gmail.com
GitHub: https://github.com/mahek-jabeen
LinkedIn: https://linkedin.com/in/mahek-jabeen`);
    link.download = 'Mahek_Jabeen_Resume.txt';
    link.click();
}

// Show contact modal
function showContactModal() {
    const modal = createModal('Get in Touch', `
        <div style="text-align: center; padding: 2rem;">
            <i class="fas fa-envelope" style="font-size: 3rem; color: #666; margin-bottom: 1rem;"></i>
            <h3 style="color: white; margin-bottom: 1rem;">Contact Me</h3>
            <p style="color: #ccc; margin-bottom: 2rem;">I'm always interested in hearing about new opportunities and exciting projects.</p>
            <div style="margin-bottom: 2rem;">
                <a href="mailto:mahekjabeen07@gmail.com" style="color: #fff; font-size: 1.1rem; text-decoration: none;">mahekjabeen07@gmail.com</a>
            </div>
            <div style="display: flex; gap: 1rem; justify-content: center; flex-wrap: wrap;">
                <a href="https://github.com" target="_blank" class="btn btn-outline">
                    <i class="fab fa-github"></i> GitHub
                </a>
                <a href="https://linkedin.com" target="_blank" class="btn btn-outline">
                    <i class="fab fa-linkedin"></i> LinkedIn
                </a>
            </div>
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
        <div style="background: #111; border-radius: 1.25rem; padding: 2rem; max-width: 90%; width: 500px; max-width: 500px; border: 1px solid rgba(255,255,255,0.1); position: relative;">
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
    const animatedElements = document.querySelectorAll('.card, .project-card, .timeline-item, .skill-tag, .stat-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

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

// Handle responsive navigation
function handleResponsiveNavigation() {
    const navPills = document.querySelectorAll('.nav-pill');
    const navbar = document.querySelector('.navbar');
    
    // Adjust navigation based on screen size
    function adjustNavigation() {
        const screenWidth = window.innerWidth;
        
        if (screenWidth < 480) {
            // On very small screens, ensure pills wrap properly
            navPills.forEach(pill => {
                pill.style.fontSize = '0.8rem';
                pill.style.padding = '0.5rem 0.75rem';
            });
        } else if (screenWidth < 768) {
            // On tablets
            navPills.forEach(pill => {
                pill.style.fontSize = '0.875rem';
                pill.style.padding = '0.5rem 1rem';
            });
        } else {
            // On desktop
            navPills.forEach(pill => {
                pill.style.fontSize = '';
                pill.style.padding = '';
            });
        }
    }
    
    // Initial adjustment
    adjustNavigation();
    
    // Adjust on resize
    window.addEventListener('resize', debounce(adjustNavigation, 250));
}

// Handle window resize
function handleWindowResize() {
    const handleResize = debounce(() => {
        // Reinitialize any layout-dependent features
        addProjectCardTilt();
        adjustTimelineForMobile();
        adjustGridLayouts();
    }, 250);
    
    window.addEventListener('resize', handleResize);
}

// Adjust timeline for mobile
function adjustTimelineForMobile() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    const screenWidth = window.innerWidth;
    
    if (screenWidth <= 768) {
        // On mobile, make all timeline items stack vertically
        timelineItems.forEach(item => {
            item.classList.remove('timeline-left', 'timeline-right');
            item.style.paddingLeft = '60px';
            item.style.paddingRight = '20px';
        });
    } else {
        // On larger screens, restore alternating layout
        timelineItems.forEach((item, index) => {
            item.style.paddingLeft = '';
            item.style.paddingRight = '';
            if (index % 2 === 0) {
                item.classList.add('timeline-left');
                item.classList.remove('timeline-right');
            } else {
                item.classList.add('timeline-right');
                item.classList.remove('timeline-left');
            }
        });
    }
}

// Adjust grid layouts
function adjustGridLayouts() {
    const dashboardGrid = document.querySelector('.dashboard-grid');
    const projectsGrid = document.querySelector('.projects-grid');
    const screenWidth = window.innerWidth;
    
    if (dashboardGrid) {
        if (screenWidth < 768) {
            dashboardGrid.style.gridTemplateColumns = '1fr';
        } else if (screenWidth < 1024) {
            dashboardGrid.style.gridTemplateColumns = 'repeat(auto-fit, minmax(280px, 1fr))';
        } else {
            dashboardGrid.style.gridTemplateColumns = '';
        }
    }
    
    if (projectsGrid) {
        if (screenWidth < 480) {
            projectsGrid.style.gridTemplateColumns = '1fr';
        } else {
            projectsGrid.style.gridTemplateColumns = '';
        }
    }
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

// Add parallax effect to stats
function addParallaxEffect() {
    const stats = document.querySelectorAll('.stat-item');
    if (stats.length > 0) {
        document.addEventListener('mousemove', (e) => {
            const x = (e.clientX / window.innerWidth - 0.5) * 10;
            const y = (e.clientY / window.innerHeight - 0.5) * 10;
            
            stats.forEach((stat, index) => {
                const factor = (index + 1) * 0.2;
                stat.style.transform = `translate(${x * factor}px, ${y * factor}px)`;
            });
        });
    }
}

// Initialize parallax effect
addParallaxEffect();

// Add skill tag hover animations
function addSkillTagAnimations() {
    const skillTags = document.querySelectorAll('.skill-tag');
    skillTags.forEach(tag => {
        tag.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px) scale(1.05)';
        });
        
        tag.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Initialize skill tag animations
addSkillTagAnimations();

// Add project card tilt effect - DISABLED
function addProjectCardTilt() {
    // Function disabled to prevent swinging/tilting effects
    return;
}

// Initialize project card tilt effect - DISABLED
// addProjectCardTilt();

// Add timeline animations
function addTimelineAnimations() {
    const timelineItems = document.querySelectorAll('.timeline-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 200);
            }
        });
    }, { threshold: 0.1 });
    
    timelineItems.forEach((item, index) => {
        item.style.opacity = '0';
        item.style.transform = item.classList.contains('timeline-left') ? 'translateX(-50px)' : 'translateX(50px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize timeline animations
addTimelineAnimations();

// Performance optimization - debounce function
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle viewport zoom changes
function handleViewportChanges() {
    let zoomLevel = window.innerWidth / window.screen.width;
    
    // Adjust layouts based on zoom level
    function adjustForZoom() {
        const currentZoom = window.innerWidth / window.screen.width;
        
        if (Math.abs(currentZoom - zoomLevel) > 0.1) {
            zoomLevel = currentZoom;
            
            // Re-adjust layouts
            adjustTimelineForMobile();
            adjustGridLayouts();
            handleResponsiveNavigation();
        }
    }
    
    // Check for zoom changes periodically
    setInterval(adjustForZoom, 1000);
}

// Initialize zoom handling
handleViewportChanges();

// Prevent horizontal scroll during animations
function preventHorizontalScroll() {
    document.addEventListener('wheel', function(e) {
        if (e.deltaY !== 0 && Math.abs(e.deltaX) < Math.abs(e.deltaY)) {
            return;
        }
        
        // Prevent horizontal scroll
        if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Initialize horizontal scroll prevention
preventHorizontalScroll();

// Handle touch events for mobile
function handleTouchEvents() {
    let touchStartX = 0;
    let touchStartY = 0;
    
    document.addEventListener('touchstart', function(e) {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    
    document.addEventListener('touchmove', function(e) {
        const touchEndX = e.touches[0].clientX;
        const touchEndY = e.touches[0].clientY;
        
        const deltaX = touchEndX - touchStartX;
        const deltaY = touchEndY - touchStartY;
        
        // Prevent horizontal swipe if it's primarily horizontal
        if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
            e.preventDefault();
        }
    }, { passive: false });
}

// Initialize touch event handling
handleTouchEvents();
