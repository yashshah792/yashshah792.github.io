// ============================================
// IMMERSIVE SOLAR SYSTEM PORTFOLIO - JavaScript
// Planet Navigation & Interactive Animations
// ============================================

document.addEventListener('DOMContentLoaded', function() {

    // ============================================
    // PLANET NAVIGATION - Active Link Management
    // ============================================

    const planetLinks = document.querySelectorAll('.planet-link');
    const planetSections = document.querySelectorAll('.planet-section');

    // Update active planet link on scroll
    function updateActivePlanet() {
        const scrollY = window.pageYOffset;

        planetSections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 200;
            const sectionId = section.getAttribute('id');

            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                planetLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', updateActivePlanet);

    // ============================================
    // SMOOTH SCROLLING - Planet to Planet Travel
    // ============================================

    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');

            if (targetId === '#') return; // Skip empty anchors

            const target = document.querySelector(targetId);
            if (target) {
                const offsetTop = target.offsetTop - 80;

                window.scrollTo({
                    top: offsetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ============================================
    // TRAVELING ROCKET - Follows Scroll Progress
    // ============================================

    const travelingRocket = document.querySelector('.traveling-rocket');

    if (travelingRocket) {
        window.addEventListener('scroll', function() {
            const scrollPercentage = (window.pageYOffset / (document.documentElement.scrollHeight - window.innerHeight)) * 100;

            // Move rocket vertically based on scroll
            const rocketPosition = 20 + (scrollPercentage * 0.6); // 20% to 80% of viewport height
            travelingRocket.style.top = rocketPosition + '%';

            // Slightly tilt rocket based on scroll direction
            if (window.lastScroll === undefined) window.lastScroll = 0;
            const scrollDelta = window.pageYOffset - window.lastScroll;
            const tilt = Math.max(-10, Math.min(10, scrollDelta * 0.5));

            travelingRocket.style.transform = `translateY(-50%) rotate(${tilt}deg)`;

            window.lastScroll = window.pageYOffset;
        });
    }

    // ============================================
    // PLANET FADE-IN ANIMATIONS
    // ============================================

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -100px 0px'
    };

    const planetObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe each planet section for fade-in
    planetSections.forEach((section, index) => {
        if (index > 0) { // Skip Earth/first section as it should be visible immediately
            section.style.opacity = '0';
            section.style.transform = 'translateY(60px)';
            section.style.transition = 'opacity 1s ease, transform 1s ease';
            planetObserver.observe(section);
        }
    });

    // ============================================
    // PLANET ATMOSPHERE PARALLAX EFFECT
    // ============================================

    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;

        document.querySelectorAll('.planet-atmosphere').forEach(atmosphere => {
            const speed = 0.3;
            atmosphere.style.transform = `translateY(${scrolled * speed}px)`;
        });

        // Parallax effect for planet cores
        document.querySelectorAll('.planet-core').forEach(core => {
            const speed = 0.15;
            core.style.transform = `translateY(${scrolled * speed}px)`;
        });
    });

    // ============================================
    // ORBITAL SKILLS - Dynamic Positioning
    // ============================================

    const orbitingSkills = document.querySelectorAll('.orbiting-skill');

    orbitingSkills.forEach((skill, index) => {
        // Add staggered hover effects
        skill.addEventListener('mouseenter', function() {
            this.style.transform = 'translate(-50%, -50%) scale(1.2)';
            this.style.zIndex = '100';
        });

        skill.addEventListener('mouseleave', function() {
            this.style.transform = 'translate(-50%, -50%) scale(1)';
            this.style.zIndex = '1';
        });
    });

    // ============================================
    // PLANET CORE ROTATION - Mouse Parallax
    // ============================================

    document.querySelectorAll('.section-planet').forEach(planet => {
        planet.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;

            this.style.transform = `rotate(${this.dataset.rotation || 0}deg) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });

        planet.addEventListener('mouseleave', function() {
            this.style.transform = `rotate(${this.dataset.rotation || 0}deg) rotateX(0) rotateY(0)`;
        });

        // Store current rotation for animation
        setInterval(() => {
            const currentRotation = parseFloat(planet.dataset.rotation || 0) + 0.1;
            planet.dataset.rotation = currentRotation % 360;
        }, 100);
    });

    // ============================================
    // STAT CARDS - Count Up Animation
    // ============================================

    const statValues = document.querySelectorAll('.stat-value');

    const statObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                const target = entry.target;
                const finalValue = target.textContent;
                const numericValue = parseInt(finalValue.replace(/\D/g, ''));

                if (numericValue) {
                    let current = 0;
                    const increment = numericValue / 30;
                    const suffix = finalValue.replace(/[\d\s]/g, '');

                    const timer = setInterval(() => {
                        current += increment;
                        if (current >= numericValue) {
                            target.textContent = finalValue;
                            clearInterval(timer);
                        } else {
                            target.textContent = Math.floor(current) + suffix;
                        }
                    }, 30);

                    target.classList.add('counted');
                }
            }
        });
    }, { threshold: 0.5 });

    statValues.forEach(stat => statObserver.observe(stat));

    // ============================================
    // WAYPOINT CARDS - Staggered Animation
    // ============================================

    const waypointCards = document.querySelectorAll('.waypoint-card');

    const waypointObserver = new IntersectionObserver(function(entries) {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateX(0)';
                }, index * 150);
            }
        });
    }, { threshold: 0.2 });

    waypointCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateX(-50px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        waypointObserver.observe(card);
    });

    // ============================================
    // PROJECT SATELLITES - Hover 3D Effect
    // ============================================

    const projectSatellites = document.querySelectorAll('.project-satellite');

    projectSatellites.forEach(satellite => {
        satellite.addEventListener('mousemove', function(e) {
            const rect = this.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateX = (y - centerY) / 15;
            const rotateY = (centerX - x) / 15;

            this.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });

        satellite.addEventListener('mouseleave', function() {
            this.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
        });
    });

    // ============================================
    // COMMUNICATION CHANNELS - Pulse Effect
    // ============================================

    const channelLinks = document.querySelectorAll('.channel-link');

    channelLinks.forEach((link, index) => {
        // Staggered pulse animation
        setInterval(() => {
            link.style.transform = 'scale(1.1)';
            setTimeout(() => {
                link.style.transform = 'scale(1)';
            }, 200);
        }, 3000 + (index * 500));
    });

    // ============================================
    // TRANSMISSION SIGNALS - Pulse Animation
    // ============================================

    const signals = document.querySelectorAll('.signal');

    signals.forEach(signal => {
        // Random pulse timing for each signal
        const randomDelay = Math.random() * 2000;
        setTimeout(() => {
            setInterval(() => {
                signal.style.transform = 'scale(1.3)';
                signal.style.opacity = '0.5';
                setTimeout(() => {
                    signal.style.transform = 'scale(1)';
                    signal.style.opacity = '1';
                }, 300);
            }, 2000);
        }, randomDelay);
    });

    // ============================================
    // SPACE DOCUMENT - Hover Effect
    // ============================================

    const spaceDocument = document.querySelector('.space-document');

    if (spaceDocument) {
        spaceDocument.addEventListener('mouseenter', function() {
            travelingRocket?.classList.add('rocket-boost');
        });

        spaceDocument.addEventListener('mouseleave', function() {
            travelingRocket?.classList.remove('rocket-boost');
        });
    }

    // ============================================
    // PERFORMANCE OPTIMIZATION
    // ============================================

    // Throttle scroll events for better performance
    let scrollTimeout;
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            window.cancelAnimationFrame(scrollTimeout);
        }
        scrollTimeout = window.requestAnimationFrame(function() {
            updateActivePlanet();
        });
    }, { passive: true });

    // ============================================
    // INITIAL LOAD ANIMATION
    // ============================================

    // Fade in first planet section smoothly
    const earthSection = document.querySelector('.earth-section');
    if (earthSection) {
        earthSection.style.opacity = '0';
        setTimeout(() => {
            earthSection.style.transition = 'opacity 1.5s ease';
            earthSection.style.opacity = '1';
        }, 100);
    }

    // Animate logo planet on load
    const logoPlanet = document.querySelector('.logo-planet');
    if (logoPlanet) {
        setTimeout(() => {
            logoPlanet.style.transform = 'scale(1.2)';
            setTimeout(() => {
                logoPlanet.style.transform = 'scale(1)';
            }, 300);
        }, 500);
    }

    console.log('🚀 Solar System Portfolio Initialized - Journey Through The Planets!');
});
