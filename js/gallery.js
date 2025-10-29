/**
 * H&B Café-Bar - Gallery JavaScript
 * Image gallery and lightbox functionality
 */

(function() {
    'use strict';

    // ========================================
    // Gallery Modal/Lightbox
    // ========================================

    /**
     * Create and initialize lightbox for gallery images
     */
    function initGalleryLightbox() {
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (galleryItems.length === 0) return;

        // Create lightbox HTML
        const lightbox = createLightbox();
        document.body.appendChild(lightbox);

        // Add click handlers to gallery items
        galleryItems.forEach((item, index) => {
            item.addEventListener('click', () => {
                openLightbox(index);
            });

            // Add keyboard support
            item.setAttribute('tabindex', '0');
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(index);
                }
            });
        });

        // Lightbox controls
        initLightboxControls();
    }

    /**
     * Create lightbox HTML structure
     */
    function createLightbox() {
        const lightbox = document.createElement('div');
        lightbox.id = 'gallery-lightbox';
        lightbox.className = 'lightbox';

        lightbox.innerHTML = `
            <div class="lightbox-backdrop"></div>
            <div class="lightbox-content">
                <button class="lightbox-close" aria-label="Close lightbox">&times;</button>
                <button class="lightbox-prev" aria-label="Previous image">&#8249;</button>
                <button class="lightbox-next" aria-label="Next image">&#8250;</button>
                <div class="lightbox-image-wrapper">
                    <img class="lightbox-image" src="" alt="">
                    <div class="lightbox-caption"></div>
                </div>
                <div class="lightbox-counter"></div>
            </div>
        `;

        // Add lightbox styles
        addLightboxStyles();

        return lightbox;
    }

    /**
     * Add lightbox CSS styles
     */
    function addLightboxStyles() {
        const style = document.createElement('style');
        style.textContent = `
            .lightbox {
                display: none;
                position: fixed;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }

            .lightbox.active {
                display: flex;
                align-items: center;
                justify-content: center;
                opacity: 1;
            }

            .lightbox-backdrop {
                position: absolute;
                top: 0;
                left: 0;
                right: 0;
                bottom: 0;
                background-color: rgba(0, 0, 0, 0.95);
            }

            .lightbox-content {
                position: relative;
                z-index: 10001;
                max-width: 90%;
                max-height: 90vh;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .lightbox-image-wrapper {
                position: relative;
                max-width: 100%;
                max-height: 80vh;
            }

            .lightbox-image {
                max-width: 100%;
                max-height: 80vh;
                object-fit: contain;
                border-radius: 8px;
                box-shadow: 0 8px 32px rgba(0, 0, 0, 0.5);
            }

            .lightbox-caption {
                position: absolute;
                bottom: -50px;
                left: 0;
                right: 0;
                text-align: center;
                color: white;
                font-size: 1.125rem;
                padding: 1rem;
            }

            .lightbox-counter {
                position: absolute;
                top: 20px;
                left: 50%;
                transform: translateX(-50%);
                color: white;
                font-size: 1rem;
                background-color: rgba(0, 0, 0, 0.5);
                padding: 0.5rem 1rem;
                border-radius: 20px;
            }

            .lightbox-close,
            .lightbox-prev,
            .lightbox-next {
                position: absolute;
                background-color: rgba(255, 255, 255, 0.1);
                color: white;
                border: 2px solid rgba(255, 255, 255, 0.3);
                font-size: 2rem;
                width: 50px;
                height: 50px;
                border-radius: 50%;
                cursor: pointer;
                transition: all 0.3s ease;
                display: flex;
                align-items: center;
                justify-content: center;
            }

            .lightbox-close:hover,
            .lightbox-prev:hover,
            .lightbox-next:hover {
                background-color: rgba(255, 255, 255, 0.2);
                border-color: rgba(255, 255, 255, 0.5);
                transform: scale(1.1);
            }

            .lightbox-close {
                top: 20px;
                right: 20px;
                font-size: 2.5rem;
                line-height: 1;
            }

            .lightbox-prev {
                left: 20px;
                top: 50%;
                transform: translateY(-50%);
            }

            .lightbox-prev:hover {
                transform: translateY(-50%) scale(1.1);
            }

            .lightbox-next {
                right: 20px;
                top: 50%;
                transform: translateY(-50%);
            }

            .lightbox-next:hover {
                transform: translateY(-50%) scale(1.1);
            }

            @media (max-width: 768px) {
                .lightbox-content {
                    max-width: 95%;
                }

                .lightbox-close,
                .lightbox-prev,
                .lightbox-next {
                    width: 40px;
                    height: 40px;
                    font-size: 1.5rem;
                }

                .lightbox-close {
                    top: 10px;
                    right: 10px;
                }

                .lightbox-prev {
                    left: 10px;
                }

                .lightbox-next {
                    right: 10px;
                }

                .lightbox-caption {
                    font-size: 1rem;
                    bottom: -40px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    /**
     * Initialize lightbox controls
     */
    function initLightboxControls() {
        const lightbox = document.getElementById('gallery-lightbox');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');
        const backdrop = lightbox.querySelector('.lightbox-backdrop');

        // Close lightbox
        closeBtn.addEventListener('click', closeLightbox);
        backdrop.addEventListener('click', closeLightbox);

        // Navigation
        prevBtn.addEventListener('click', () => navigateLightbox('prev'));
        nextBtn.addEventListener('click', () => navigateLightbox('next'));

        // Keyboard navigation
        document.addEventListener('keydown', handleLightboxKeyboard);
    }

    /**
     * Open lightbox with specific image
     */
    function openLightbox(index) {
        const lightbox = document.getElementById('gallery-lightbox');
        const galleryItems = document.querySelectorAll('.gallery-item');

        lightbox.currentIndex = index;
        updateLightboxImage(index);

        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';

        // Focus management for accessibility
        lightbox.querySelector('.lightbox-close').focus();
    }

    /**
     * Close lightbox
     */
    function closeLightbox() {
        const lightbox = document.getElementById('gallery-lightbox');
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }

    /**
     * Navigate lightbox (prev/next)
     */
    function navigateLightbox(direction) {
        const lightbox = document.getElementById('gallery-lightbox');
        const galleryItems = document.querySelectorAll('.gallery-item');
        const totalImages = galleryItems.length;

        let newIndex = lightbox.currentIndex;

        if (direction === 'prev') {
            newIndex = (newIndex - 1 + totalImages) % totalImages;
        } else {
            newIndex = (newIndex + 1) % totalImages;
        }

        lightbox.currentIndex = newIndex;
        updateLightboxImage(newIndex);
    }

    /**
     * Update lightbox image and caption
     */
    function updateLightboxImage(index) {
        const lightbox = document.getElementById('gallery-lightbox');
        const galleryItems = document.querySelectorAll('.gallery-item');
        const totalImages = galleryItems.length;

        const item = galleryItems[index];
        const img = item.querySelector('img');
        const overlay = item.querySelector('.gallery-overlay');

        const lightboxImage = lightbox.querySelector('.lightbox-image');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const lightboxCounter = lightbox.querySelector('.lightbox-counter');

        // Update image
        lightboxImage.src = img.src;
        lightboxImage.alt = img.alt;

        // Update caption
        if (overlay) {
            const title = overlay.querySelector('h4')?.textContent || '';
            const description = overlay.querySelector('p')?.textContent || '';
            lightboxCaption.innerHTML = `<strong>${title}</strong><br>${description}`;
        } else {
            lightboxCaption.textContent = img.alt;
        }

        // Update counter
        lightboxCounter.textContent = `${index + 1} / ${totalImages}`;
    }

    /**
     * Handle keyboard navigation in lightbox
     */
    function handleLightboxKeyboard(e) {
        const lightbox = document.getElementById('gallery-lightbox');

        if (!lightbox.classList.contains('active')) return;

        switch(e.key) {
            case 'Escape':
                closeLightbox();
                break;
            case 'ArrowLeft':
                navigateLightbox('prev');
                break;
            case 'ArrowRight':
                navigateLightbox('next');
                break;
        }
    }

    // ========================================
    // Gallery Filtering (if needed in future)
    // ========================================

    /**
     * Initialize gallery category filtering
     */
    function initGalleryFilter() {
        const filterButtons = document.querySelectorAll('.gallery-filter-btn');
        const galleryItems = document.querySelectorAll('.gallery-item');

        if (filterButtons.length === 0) return;

        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const category = btn.dataset.category;

                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                // Filter gallery items
                galleryItems.forEach(item => {
                    if (category === 'all' || item.dataset.category === category) {
                        item.style.display = 'block';
                        setTimeout(() => {
                            item.style.opacity = '1';
                            item.style.transform = 'scale(1)';
                        }, 10);
                    } else {
                        item.style.opacity = '0';
                        item.style.transform = 'scale(0.8)';
                        setTimeout(() => {
                            item.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }

    // ========================================
    // Initialize Gallery Features
    // ========================================

    /**
     * Initialize all gallery features
     */
    function init() {
        initGalleryLightbox();
        initGalleryFilter();

        console.log('Gallery initialized successfully! 🖼️');
    }

    // Run initialization when DOM is ready
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

})();
