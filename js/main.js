// Main JavaScript file for Samoy Coffee website

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Кофейня "Самей" загружена');

    // Initialize mobile menu
    initMobileMenu();

    // Initialize gallery filters
    initGalleryFilters();

    // Initialize menu filters
    initMenuFilters();

    // Initialize contact form
    initContactForm();

    // Update current year in footer
    updateCurrentYear();

    // Initialize animations
    initAnimations();
});

// Mobile menu functionality
function initMobileMenu() {
    const nav = document.querySelector('.nav');
    const navList = document.querySelector('.nav-list');

    if (window.innerWidth <= 768) {
        // Create mobile menu button
        const mobileBtn = document.createElement('button');
        mobileBtn.className = 'mobile-menu-btn';
        mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';

        // Insert button before nav
        nav.parentNode.insertBefore(mobileBtn, nav);

        // Toggle menu on button click
        mobileBtn.addEventListener('click', function() {
            nav.classList.toggle('show');
            this.innerHTML = nav.classList.contains('show') ?
                '<i class="fas fa-times"></i>' :
                '<i class="fas fa-bars"></i>';
        });

        // Close menu when clicking on a link
        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('show');
                mobileBtn.innerHTML = '<i class="fas fa-bars"></i>';
            });
        });

        // Add mobile styles
        const style = document.createElement('style');
        style.textContent = `
            .mobile-menu-btn {
                display: block;
                position: absolute;
                top: 20px;
                right: 20px;
                background: linear-gradient(180deg, #c97a3a, #8b4a1d);
                color: white;
                border: none;
                border-radius: 5px;
                padding: 10px;
                font-size: 20px;
                cursor: pointer;
                z-index: 100;
                box-shadow: 0 4px 0 #5a2a0c;
            }
            
            .nav.show .nav-list {
                display: flex;
                flex-direction: column;
                position: absolute;
                top: 70px;
                right: 20px;
                background: white;
                border-radius: 10px;
                padding: 20px;
                box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                z-index: 99;
            }
            
            .nav.show .nav-list a {
                color: #2b1a12;
                background: #f5f5f5;
                margin-bottom: 10px;
            }
        `;
        document.head.appendChild(style);
    }
}

// Gallery filters
function initGalleryFilters() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    if (filterButtons.length > 0) {
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                const filter = this.dataset.filter;

                // Filter gallery items
                galleryItems.forEach(item => {
                    const category = item.dataset.category;

                    if (filter === 'all' || category === filter) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// Menu filters
function initMenuFilters() {
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuItems = document.querySelectorAll('.menu-item');

    if (categoryButtons.length > 0) {
        categoryButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                categoryButtons.forEach(btn => btn.classList.remove('active'));

                // Add active class to clicked button
                this.classList.add('active');

                const category = this.dataset.category;

                // Filter menu items
                menuItems.forEach(item => {
                    const itemCategory = item.dataset.category;

                    if (category === 'all' || itemCategory === category) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'translateY(0)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

// Contact form
function initContactForm() {
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();

            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');

            // Simple validation
            if (!name || !email || !message) {
                showNotification('Пожалуйста, заполните все поля', 'error');
                return;
            }

            if (!isValidEmail(email)) {
                showNotification('Введите корректный email', 'error');
                return;
            }

            // Show success message
            showNotification('Сообщение отправлено! Мы свяжемся с вами в ближайшее время.', 'success');

            // Reset form
            this.reset();
        });
    }
}

// Email validation
function isValidEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

// Show notification
function showNotification(message, type = 'success') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
        <span>${message}</span>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 15px 25px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            display: flex;
            align-items: center;
            gap: 10px;
            z-index: 1000;
            transform: translateX(150%);
            transition: transform 0.3s ease;
            border-left: 4px solid #4CAF50;
        }
        
        .notification.success {
            border-left-color: #4CAF50;
        }
        
        .notification.error {
            border-left-color: #f44336;
        }
        
        .notification.show {
            transform: translateX(0);
        }
        
        .notification i {
            font-size: 24px;
        }
        
        .notification.success i {
            color: #4CAF50;
        }
        
        .notification.error i {
            color: #f44336;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(notification);

    // Show notification
    setTimeout(() => notification.classList.add('show'), 10);

    // Hide after 5 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 5000);
}

// Update current year in footer
function updateCurrentYear() {
    const yearElements = document.querySelectorAll('footer p');
    const currentYear = new Date().getFullYear();

    yearElements.forEach(element => {
        if (element.textContent.includes('2025')) {
            element.textContent = element.textContent.replace('2025', currentYear);
        }
    });
}

// Initialize animations
function initAnimations() {
    // Animate elements on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animated');

                // Animate counters
                if (entry.target.classList.contains('stat-number')) {
                    animateCounter(entry.target);
                }
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.feature-card, .menu-item, .event-card, .gallery-item, .stat-number').forEach(el => {
        observer.observe(el);
    });

    // Add animation styles
    const style = document.createElement('style');
    style.textContent = `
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
        
        .animated {
            animation: fadeInUp 0.6s ease forwards;
        }
        
        .feature-card,
        .menu-item,
        .event-card,
        .gallery-item {
            opacity: 0;
        }
    `;
    document.head.appendChild(style);
}

// Animate counter
function animateCounter(element) {
    const target = parseInt(element.textContent);
    let current = 0;
    const increment = target / 100;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            element.textContent = target + '+';
            clearInterval(timer);
        } else {
            element.textContent = Math.floor(current);
        }
    }, 20);
}

// Coffee image hover effect
document.querySelectorAll('.floating-coffee').forEach(coffee => {
    coffee.addEventListener('mouseenter', function() {
        this.style.animation = 'float 1.5s ease-in-out infinite';
        this.style.filter = 'drop-shadow(0 0 15px rgba(199, 110, 30, 0.7))';
    });

    coffee.addEventListener('mouseleave', function() {
        this.style.animation = 'float 3.2s ease-in-out infinite';
        this.style.filter = 'drop-shadow(0 0 10px rgba(199, 110, 30, 0.5))';
    });
});

// Photo placeholder hover effect
document.querySelectorAll('.photo-placeholder').forEach(photo => {
    photo.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.05)';
        this.style.boxShadow = '0 15px 40px rgba(139, 69, 19, 0.3)';
    });

    photo.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1)';
        this.style.boxShadow = 'none';
    });
});

// Menu item hover effect
document.querySelectorAll('.menu-item').forEach(item => {
    item.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 20px 40px rgba(0, 0, 0, 0.1)';
    });

    item.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 10px 30px rgba(0, 0, 0, 0.05)';
    });
});

// Event card hover effect
document.querySelectorAll('.event-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.querySelector('.event-date').style.background = 'linear-gradient(135deg, #ff9f43, #c76e1e)';
    });

    card.addEventListener('mouseleave', function() {
        this.querySelector('.event-date').style.background = 'linear-gradient(135deg, #c76e1e, #ff9f43)';
    });
});

// Gallery item click for lightbox (basic)
document.querySelectorAll('.gallery-item .photo-placeholder').forEach(photo => {
    photo.addEventListener('click', function() {
        const item = this.closest('.gallery-item');
        const title = item.querySelector('.photo-info h3')?.textContent || 'Фотография';
        const description = item.querySelector('.photo-info p')?.textContent || '';

        showImageModal(title, description);
    });
});

// Show image modal
function showImageModal(title, description) {
    const modal = document.createElement('div');
    modal.className = 'image-modal';
    modal.innerHTML = `
        <div class="modal-content">
            <button class="modal-close">&times;</button>
            <div class="modal-image">
                <div class="photo-placeholder large">
                    <i class="fas fa-image"></i>
                    <p>${title}</p>
                </div>
            </div>
            <div class="modal-info">
                <h3>${title}</h3>
                <p>${description}</p>
            </div>
        </div>
    `;

    // Add styles
    const style = document.createElement('style');
    style.textContent = `
        .image-modal {
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: rgba(0, 0, 0, 0.8);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .image-modal.show {
            opacity: 1;
        }
        
        .modal-content {
            background: white;
            border-radius: 15px;
            max-width: 500px;
            width: 90%;
            position: relative;
            transform: translateY(-50px);
            transition: transform 0.3s ease;
        }
        
        .image-modal.show .modal-content {
            transform: translateY(0);
        }
        
        .modal-close {
            position: absolute;
            top: 15px;
            right: 15px;
            background: none;
            border: none;
            font-size: 30px;
            color: #666;
            cursor: pointer;
            z-index: 10;
        }
        
        .modal-image {
            padding: 30px;
        }
        
        .modal-info {
            padding: 20px;
            border-top: 1px solid #eee;
        }
        
        .modal-info h3 {
            color: #2b1a12;
            margin-bottom: 10px;
        }
        
        .modal-info p {
            color: #666;
            font-size: 14px;
        }
        
        .photo-placeholder.large {
            min-height: 250px;
        }
    `;
    document.head.appendChild(style);

    document.body.appendChild(modal);

    // Show modal
    setTimeout(() => modal.classList.add('show'), 10);
    document.body.style.overflow = 'hidden';

    // Close modal
    modal.querySelector('.modal-close').addEventListener('click', () => {
        modal.classList.remove('show');
        setTimeout(() => {
            modal.remove();
            document.body.style.overflow = '';
        }, 300);
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        }
    });

    // Close on ESC
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.parentNode) {
            modal.classList.remove('show');
            setTimeout(() => {
                modal.remove();
                document.body.style.overflow = '';
            }, 300);
        }
    });
}