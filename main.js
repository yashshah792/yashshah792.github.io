// Removed Node.JS imports to enable universal pure-static hosting without build dependencies
gsap.registerPlugin(ScrollTrigger);

// --- 1. BOOT SEQUENCE (STARTING LIGHTS) ---
function initBootSequence() {
    // 1. One-time Title Fade-In
    gsap.fromTo('.hero-title-group', 
        { opacity: 0, y: 50 }, 
        { opacity: 1, y: 0, duration: 1.5, ease: "power3.out", delay: 0.5 }
    );

    const lights = document.querySelectorAll('.light');
    if (lights.length === 0) return;

    // 2. Infinite Looping Lights Sequence
    const tl = gsap.timeline({ repeat: -1, repeatDelay: 3 });

    // Reset container and explicitly wipe lights for the new cycle
    tl.set('.launch-sequence', { x: 0, opacity: 1 });
    tl.set(lights, { backgroundColor: '#1a1a1a', boxShadow: 'none', opacity: 1 });

    // Pause for 1 second of suspense before the sequence starts
    tl.to({}, { duration: 1.0 });

    // 5 Red Lights On Sequence
    for (let i = 0; i < 5; i++) {
        tl.to(lights[i * 2], { 
            backgroundColor: '#FF0000', 
            boxShadow: '0 0 20px #FF0000', 
            duration: 0.2 
        }, i * 0.4 + 1.0); // Offset by the suspense pause
    }
    
    // brief pause
    tl.to({}, { duration: 0.6 });

    // Lights Out -> Green GO!
    tl.to(lights, { 
        backgroundColor: '#00FF00', 
        boxShadow: '0 0 40px #00FF00', 
        duration: 0.1 
    });
    
    // Fly sequence panel off-screen
    tl.to('.launch-sequence', { x: 200, opacity: 0, duration: 1, ease: "power2.in" }, "+=0.8");
    
    // Wipe lights to default black completely off-screen, eliminating the 1-frame green flash bug on loop restart
    tl.set(lights, { backgroundColor: '#1a1a1a', boxShadow: 'none' });
}

// --- 2. HUD TELEMETRY CONTROLS ---
function initHUD() {
    const velocityEl = document.getElementById('hud-velocity');
    const altitudeEl = document.getElementById('hud-altitude');
    const velocityBar = document.getElementById('velocity-bar');
    const altitudeBar = document.getElementById('altitude-bar');

    if (!velocityEl || !altitudeEl) return;

    ScrollTrigger.create({
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
            // Altitude metric (simulate climbing into orbit)
            const alt = Math.floor(self.progress * 450000); 
            altitudeEl.textContent = alt.toLocaleString();
            altitudeBar.style.width = `${self.progress * 100}%`;

            // Velocity metric (base mach + scroll speed burst)
            const scrollVel = Math.abs(self.getVelocity() / 150);
            const baseVelocity = 3.5 + (self.progress * 25);
            const currentVelocity = (baseVelocity + scrollVel).toFixed(2);
            velocityEl.textContent = currentVelocity;
            
            const velPct = Math.min((currentVelocity / 40) * 100, 100);
            velocityBar.style.width = `${velPct}%`;
        }
    });
}

// --- 3. SECTION PARALLAX & ENTRANCES ---
function initSections() {
    const panels = gsap.utils.toArray('.panel');

    panels.forEach((panel, i) => {
        if (i === 0) return; // Skip Hero which is handled by boot sequence
        
        const content = panel.querySelector('.content-wrapper');
        
        gsap.from(content, {
            scrollTrigger: {
                trigger: panel,
                start: "top 80%",
                toggleActions: "play none none reverse"
            },
            y: 100,
            opacity: 0,
            duration: 1.2,
            ease: "power4.out"
        });
    });

    // Timeline Nodes & F1 Car Animation (Pinned Vertical Experience)
    const experienceSection = document.querySelector('.section-experience');
    const f1Car = document.getElementById('f1-car');
    const smokeContainer = document.getElementById('smoke-container');
    const nodes = gsap.utils.toArray('.timeline-node');

    if (experienceSection && f1Car && nodes.length > 0) {
        
        gsap.set(f1Car, { x: 0, y: 0 });
        gsap.set(nodes, { opacity: 0.2, x: 50 });

        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: '.timeline-track',
                start: "top 50%",
                end: "bottom 50%",
                pin: false,
                scrub: 0.5,
                onUpdate: (self) => {
                    // Check scrolling speed to emit smoke
                    if (Math.abs(self.getVelocity()) > 20) {
                        emitSmoke();
                    }
                }
            }
        });

        nodes.forEach((node, i) => {
            tl.to(f1Car, {
                y: () => node.offsetTop + 24, // Move down to node marker
                duration: 2,
                ease: "power1.inOut"
            }, i * 2);

            tl.to(node, {
                opacity: 1,
                x: 0,
                duration: 1,
                ease: "back.out(1.2)"
            }, (i * 2) + 0.8);

            if (i > 0) {
                tl.to(nodes[i - 1], {
                    opacity: 0.3,
                    duration: 1
                }, (i * 2) + 0.8);
            }
        });

        function emitSmoke() {
            if(!smokeContainer) return;
            const smoke = document.createElement("div");
            smoke.classList.add("smoke-particle");
            smokeContainer.appendChild(smoke);
            
            const size = 15 + Math.random() * 25;
            gsap.set(smoke, {
                width: size, height: size,
                x: (Math.random() - 0.5) * 15 - (size/2),
                y: -10 - Math.random() * 20, // behind the car
                opacity: 0.6
            });

            gsap.to(smoke, {
                y: "-=" + (100 + Math.random() * 100), // Push back upwards
                x: "-=" + ((Math.random() - 0.5) * 80), // Swirl
                opacity: 0,
                scale: 1.5 + Math.random(),
                duration: 0.6 + Math.random() * 0.4,
                onComplete: () => smoke.remove()
            });
        }
    }

    // Skills Grid Stagger
    gsap.from('.spec-card', {
        scrollTrigger: {
            trigger: '.section-skills',
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        y: 60,
        opacity: 0,
        stagger: 0.15,
        duration: 0.8,
        ease: "power2.out"
    });

    // Projects Grid Stagger
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.section-projects',
            start: "top 75%",
            toggleActions: "play none none reverse"
        },
        x: 100,
        opacity: 0,
        stagger: 0.2,
        duration: 1,
        ease: "power3.out"
    });
}

// --- 4. 3D PARTICLE SYSTEM (F1 SPARKS / STAR DUST) ---
function initParticles() {
    const container = document.getElementById('particle-container');
    if (!container) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // optimize
    container.appendChild(renderer.domElement);

    const particlesGeometry = new THREE.BufferGeometry();
    const particlesCount = 2000;
    const posArray = new Float32Array(particlesCount * 3);

    for(let i = 0; i < particlesCount * 3; i++) {
        // Spread particles
        posArray[i * 3] = (Math.random() - 0.5) * 15;     // x
        posArray[i * 3 + 1] = (Math.random() - 0.5) * 15; // y
        posArray[i * 3 + 2] = (Math.random() - 0.5) * 10 - 2; // z (push back)
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    
    // Custom neon texture effect via points material
    const material = new THREE.PointsMaterial({
        size: 0.02,
        color: 0x00E5FF, 
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });

    const particlesMesh = new THREE.Points(particlesGeometry, material);
    scene.add(particlesMesh);
    
    camera.position.z = 3;

    let mouseY = 0;
    let targetY = 0;
    
    let windowHalfY = window.innerHeight / 2;

    window.addEventListener('scroll', () => {
        mouseY = window.scrollY;
    });

    const clock = new THREE.Clock();
    
    function animate() {
        requestAnimationFrame(animate);
        const elapsedTime = clock.getElapsedTime();
        
        targetY = mouseY * 0.0015;
        
        // Steady rotation + scroll influence
        particlesMesh.rotation.y = elapsedTime * 0.05;
        particlesMesh.position.y = targetY; // Parallax

        renderer.render(scene, camera);
    }
    animate();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

// --- INITIALIZATION ---
document.addEventListener("DOMContentLoaded", () => {
    // Nav active state click handling
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            if (link.getAttribute('target') === '_blank') return;
            
            e.preventDefault();
            const targetId = link.getAttribute('data-target');
            const targetElement = document.getElementById(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');
        });
    });

    initBootSequence();
    initHUD();
    initSections();
    initParticles();
});
