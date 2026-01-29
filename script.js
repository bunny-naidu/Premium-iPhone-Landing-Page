document.addEventListener('DOMContentLoaded', () => {
    // Intersection Observer for scroll reveal
    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.scroll-reveal').forEach(el => {
        revealObserver.observe(el);
    });

    // Color Switcher Logic
    const colorDots = document.querySelectorAll('.color-dot');
    const phonePreviewImg = document.getElementById('color-phone-img');

    colorDots.forEach(dot => {
        dot.addEventListener('click', () => {
            // Update active state
            colorDots.forEach(d => d.classList.remove('active'));
            dot.classList.add('active');

            // Update image with a smooth fade
            const imageSrc = dot.getAttribute('data-image');

            if (phonePreviewImg.src.includes(imageSrc)) return;

            phonePreviewImg.style.opacity = '0';
            phonePreviewImg.style.transform = 'scale(0.95) translateY(10px)';

            setTimeout(() => {
                phonePreviewImg.src = imageSrc;
                phonePreviewImg.style.opacity = '1';
                phonePreviewImg.style.transform = 'scale(1) translateY(0)';
            }, 500);
        });
    });

    // Feature 3: Depth of Field Camera Showcase
    const cameraVisual = document.querySelector('.camera-visual');
    const cameraSection = document.querySelector('.camera-section');

    if (cameraVisual && cameraSection) {
        cameraVisual.addEventListener('mouseenter', () => {
            cameraSection.classList.add('bokeh-active');
        });
        cameraVisual.addEventListener('mouseleave', () => {
            cameraSection.classList.remove('bokeh-active');
        });
    }

    // Feature 5: Liquid Retina Glass Reflection
    const reflectiveImages = document.querySelectorAll('.hero-parallax-img, .display-image, .colors-image');

    reflectiveImages.forEach(img => {
        // Create reflection overlay if it doesn't exist
        const container = img.parentElement;
        if (container && !container.querySelector('.reflection-overlay')) {
            const overlay = document.createElement('div');
            overlay.classList.add('reflection-overlay');
            container.style.position = 'relative';
            container.appendChild(overlay);

            container.addEventListener('mousemove', (e) => {
                const rect = container.getBoundingClientRect();
                const x = ((e.clientX - rect.left) / rect.width) * 100;
                const y = ((e.clientY - rect.top) / rect.height) * 100;
                overlay.style.background = `linear-gradient(${105 + (x - 50) * 0.1}deg, 
                    rgba(255, 255, 255, 0) ${x - 20}%, 
                    rgba(255, 255, 255, 0.3) ${x}%, 
                    rgba(255, 255, 255, 0) ${x + 20}%)`;
                overlay.style.opacity = '1';
            });

            container.addEventListener('mouseleave', () => {
                overlay.style.opacity = '0';
            });
        }
    });

    // Improved Parallax effect
    const heroImg = document.querySelector('.hero-parallax-img');
    const parallaxContainer = document.querySelector('.parallax-container');

    if (parallaxContainer && heroImg) {
        parallaxContainer.addEventListener('mousemove', (e) => {
            const rect = parallaxContainer.getBoundingClientRect();
            const mouseX = e.clientX - rect.left;
            const mouseY = e.clientY - rect.top;

            const xPct = (mouseX / rect.width - 0.5) * 20;
            const yPct = (mouseY / rect.height - 0.5) * 20;

            heroImg.style.transform = `translateX(${xPct}px) translateY(${yPct}px) rotateY(${xPct * 0.2}deg) rotateX(${-yPct * 0.2}deg)`;
        });

        parallaxContainer.addEventListener('mouseleave', () => {
            heroImg.style.transform = 'translate(0, 0) rotateY(0) rotateX(0)';
        });
    }

    // Magnetic UI Effect
    const magneticElements = document.querySelectorAll('.nav-links a, .view-specs-btn');
    magneticElements.forEach(btn => {
        btn.addEventListener('mousemove', function (e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            this.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });

        btn.addEventListener('mouseleave', function () {
            this.style.transform = `translate(0px, 0px)`;
        });
    });

    // Scroll-Triggered Parallax Text
    const parallaxTexts = document.querySelectorAll('.parallax-text');
    window.addEventListener('scroll', () => {
        const scrolled = window.pageYOffset;
        parallaxTexts.forEach(text => {
            const pos = text.getBoundingClientRect().top + scrolled;
            const speed = 0.15;
            const diff = (scrolled - pos) * speed;
            text.style.transform = `translateY(${diff}px)`;
        });
    });

    // Specs Drawer Logic
    const specsDrawer = document.getElementById('specs-drawer');
    const openSpecs = document.getElementById('open-specs');
    const closeSpecs = document.getElementById('close-specs');

    if (openSpecs && specsDrawer && closeSpecs) {
        openSpecs.addEventListener('click', () => {
            specsDrawer.classList.add('active');
            document.body.style.overflow = 'hidden'; // Lock scroll
        });

        closeSpecs.addEventListener('click', () => {
            specsDrawer.classList.remove('active');
            document.body.style.overflow = 'auto'; // Unlock scroll
        });
    }

    // Smooth scroll for nav links
    document.querySelectorAll('.nav-links a').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});
