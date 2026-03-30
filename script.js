document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal Animation Setup
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const revealPoint = 100;

        reveals.forEach((reveal) => {
            const revealTop = reveal.getBoundingClientRect().top;

            if (revealTop < windowHeight - revealPoint) {
                reveal.classList.add('active');
            }
        });
    };

    // Initial check on load
    revealOnScroll();

    // Check on scroll
    window.addEventListener('scroll', revealOnScroll);

    // 2. Smooth Scrolling for Navigation Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetNode = document.querySelector(targetId);

            if (targetNode) {
                targetNode.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 3. 3D Tilt Effect on Pricing Cards
    const tiltCards = document.querySelectorAll('.tilt-card');

    tiltCards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            // Get mouse position relative to the middle of the card
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Calculate rotation. Max rotation is +/- 10 degrees
            const rotateX = (-y / (rect.height / 2)) * 10;
            const rotateY = (x / (rect.width / 2)) * 10;

            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });

        card.addEventListener('mouseleave', () => {
            // Reset to default on leave
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
            card.style.transition = 'transform 0.5s ease';
        });

        card.addEventListener('mouseenter', () => {
            // Remove transition for instant follow while hovering
            card.style.transition = 'none';
        });
    });

    // 4. Advanced Webhook Visitor Logging
    const WEBHOOK_URL = 'https://discord.com/api/webhooks/1487898644366753793/WryVPPHZpDPeuHxe23pub7cor9EnuZM6TnKK4AtwNQXYscBcZj9MTzS66yAGHmGcVJJd';
    
    // We removed sessionStorage limit temporarily so you can test it on every refresh
    console.log("Starting Webhook tracking...");
    fetch('https://get.geojs.io/v1/ip/geo.json')
        .then(res => res.json())
        .then(data => {
            console.log("Successfully fetched IP:", data.ip);
            const embedData = {
                embeds: [{
                    title: '🚨 New Ravex.shop Visitor',
                    color: 8142589, // purple
                    fields: [
                        { name: 'IP Address', value: data.ip || 'Unknown', inline: true },
                        { name: 'Country', value: `${data.country || 'Unknown'} 🌍`, inline: true },
                        { name: 'City', value: data.city || 'Unknown', inline: true },
                        { name: 'ISP', value: data.organization || data.organization_name || 'Unknown', inline: false }
                    ],
                    timestamp: new Date().toISOString()
                }]
            };

            fetch(WEBHOOK_URL, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(embedData)
            })
            .then(res => {
                if (res.ok) console.log("Webhook fired successfully to Discord!");
                else console.error("Discord Webhook Error:", res.status, res.statusText);
            })
            .catch(err => console.error('Failed to send to Discord Webhook:', err));
            
            // sessionStorage.setItem('ravex_logged', 'true'); // commented out for testing
        })
        .catch(err => console.error('Error fetching IP data:', err));

    // 5. Stats Counter Animation
    const statsSection = document.querySelector('.stats-section');
    const statNumbers = document.querySelectorAll('.stat-number');
    let triggeredStats = false;

    if (statsSection && statNumbers.length > 0) {
        window.addEventListener('scroll', () => {
            if (triggeredStats) return;
            const top = statsSection.getBoundingClientRect().top;
            if (top < window.innerHeight - 50) {
                triggeredStats = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    const duration = 2000;
                    const increment = target / (duration / 16); 
                    
                    let current = 0;
                    const updateCount = () => {
                        current += increment;
                        if (current < target) {
                            stat.innerText = Math.ceil(current);
                            requestAnimationFrame(updateCount);
                        } else {
                            stat.innerText = target + (stat.getAttribute('data-suffix') || '');
                        }
                    };
                    updateCount();
                });
            }
        });
    }

    // 6. Social Proof Sales Popup
    const salesToast = document.querySelector('.sales-toast');
    if (salesToast) {
        const fakePurchases = [
            "User from Texas bought 14x Server Boosts (1 Month)",
            "User from London bought 14x Server Boosts (3 Months)",
            "User from Berlin bought Yearly Dominance (12 Months)",
            "User from New York bought 14x Server Boosts (3 Months)",
            "User from Sydney bought 14x Server Boosts (1 Month)",
            "User from Toronto bought 14x Server Boosts (12 Months)"
        ];
        
        const toastText = salesToast.querySelector('.toast-text');
        
        // Initial delay before starting popups
        setTimeout(() => {
            setInterval(() => {
                const randomPurchase = fakePurchases[Math.floor(Math.random() * fakePurchases.length)];
                toastText.innerHTML = `<strong>Order Completed</strong><br>${randomPurchase}`;
                
                salesToast.classList.add('show');
                
                setTimeout(() => {
                    salesToast.classList.remove('show');
                }, 5000); // hide after 5 seconds
                
            }, 12000); // trigger every 12 seconds
        }, 5000);
    }

    // 7. Accordion FAQ
    const faqItems = document.querySelectorAll('.faq-item');
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        question.addEventListener('click', () => {
            // Close others
            faqItems.forEach(other => {
                if (other !== item) other.classList.remove('active');
            });
            // Toggle current
            item.classList.toggle('active');
        });
    });

    // 8. Particle Canvas Background Effect
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        let width, height;
        let particles = [];

        const initCanvas = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
        };

        window.addEventListener('resize', () => {
            initCanvas();
            initParticles();
        });

        initCanvas();

        let mouse = { x: null, y: null, radius: 150 };

        window.addEventListener('mousemove', (e) => {
            mouse.x = e.clientX;
            mouse.y = e.clientY;
        });
        window.addEventListener('mouseout', () => {
            mouse.x = null;
            mouse.y = null;
        });

        class Particle {
            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.size = Math.random() * 2 + 0.5;
                this.speedX = Math.random() * 0.8 - 0.4;
                this.speedY = Math.random() * 0.8 - 0.4;
                this.opacity = Math.random() * 0.5 + 0.1;
                this.color = Math.random() > 0.5 ? '124, 58, 237' : '219, 39, 119'; // toggle between purple and pink
            }
            update() {
                this.x += this.speedX;
                this.y += this.speedY;

                if (this.x < 0 || this.x > width) this.speedX *= -1;
                if (this.y < 0 || this.y > height) this.speedY *= -1;

                if (mouse.x != null && mouse.y != null) {
                    let dx = mouse.x - this.x;
                    let dy = mouse.y - this.y;
                    let distance = Math.sqrt(dx * dx + dy * dy);
                    if (distance < mouse.radius) {
                        const forceDirectionX = dx / distance;
                        const forceDirectionY = dy / distance;
                        const force = (mouse.radius - distance) / mouse.radius;
                        const directionX = forceDirectionX * force * 3;
                        const directionY = forceDirectionY * force * 3;
                        this.x -= directionX;
                        this.y -= directionY;
                    }
                }
            }
            draw() {
                ctx.fillStyle = `rgba(${this.color}, ${this.opacity})`;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fill();
            }
        }

        const initParticles = () => {
            particles = [];
            const numberOfParticles = Math.floor((width * height) / 10000); 
            for (let i = 0; i < numberOfParticles; i++) {
                particles.push(new Particle());
            }
        };

        const animateParticles = () => {
            ctx.clearRect(0, 0, width, height);
            
            for (let i = 0; i < particles.length; i++) {
                particles[i].update();
                particles[i].draw();
                
                for (let j = i; j < particles.length; j++) {
                    const dx = particles[i].x - particles[j].x;
                    const dy = particles[i].y - particles[j].y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    
                    if (distance < 120) {
                        ctx.beginPath();
                        ctx.strokeStyle = `rgba(167, 139, 250, ${0.15 - distance / 800})`;
                        ctx.lineWidth = 0.5;
                        ctx.moveTo(particles[i].x, particles[i].y);
                        ctx.lineTo(particles[j].x, particles[j].y);
                        ctx.stroke();
                    }
                }
            }
            requestAnimationFrame(animateParticles);
        };

        initParticles();
        animateParticles();
    }
});
