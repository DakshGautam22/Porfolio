/**
 * Daksh Gautam Portfolio - Core JS Interaction
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------------------
    // 1. Preloader dismissal
    // ----------------------------------------------------
    const loader = document.getElementById('loader');
    
    // Safety timeout to hide preloader after 2.2 seconds maximum
    const preloaderTimeout = setTimeout(() => {
        hideLoader();
    }, 2200);

    window.addEventListener('load', () => {
        clearTimeout(preloaderTimeout);
        hideLoader();
    });

    function hideLoader() {
        if (loader) {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.style.display = 'none';
            }, 600);
        }
    }

    // ----------------------------------------------------
    // 2. Mobile Menu Toggle & Header Scroll
    // ----------------------------------------------------
    const hamburger = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const header = document.querySelector('.header');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (hamburger && navMenu) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    });

    // Header scroll background change
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ----------------------------------------------------
    // 3. Scroll Reveal & Active Navigation Observer
    // ----------------------------------------------------
    const revealElements = document.querySelectorAll('.reveal-fade, .about-card, .skills-category-card, .portfolio-card, .campaign-card, .why-card, .testimonial-card');
    const sections = document.querySelectorAll('section');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                
                // Specific trigger for chart animations
                if (entry.target.classList.contains('campaign-card')) {
                    animateCampaignCharts(entry.target);
                }
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    revealElements.forEach(el => {
        el.classList.add('reveal-fade');
        revealObserver.observe(el);
    });

    // Active Navigation Highlighting
    const navObserverOptions = {
        threshold: 0.3,
        rootMargin: '-80px 0px -50% 0px'
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active-link');
                    } else {
                        link.classList.remove('active-link');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(sec => navObserver.observe(sec));

    // ----------------------------------------------------
    // 4. Chart Animations
    // ----------------------------------------------------
    function animateCampaignCharts(card) {
        // Line chart animations
        const chartLine = card.querySelector('.chart-line');
        if (chartLine) {
            chartLine.style.animation = 'none';
            // Trigger reflow
            chartLine.offsetHeight;
            chartLine.style.animation = 'drawLine 2.5s forwards ease-in-out';
        }

        // Bar chart animations
        const bars = card.querySelectorAll('.bar');
        bars.forEach(bar => {
            const height = bar.getAttribute('data-height');
            bar.style.height = '0px';
            setTimeout(() => {
                bar.style.height = height;
            }, 100);
        });
    }

    // ----------------------------------------------------
    // 5. Portfolio Showcase Filtering
    // ----------------------------------------------------
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioCards = document.querySelectorAll('.portfolio-card');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            portfolioCards.forEach(card => {
                const category = card.getAttribute('data-category');
                
                // Reset card reveal animation delay
                card.style.transitionDelay = '0s';

                if (filterValue === 'all' || category === filterValue) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.9)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ----------------------------------------------------
    // 6. Content Creation Sandbox Tabs
    // ----------------------------------------------------
    const sandboxTabs = document.querySelectorAll('.sandbox-tab-btn');
    const sandboxPanels = document.querySelectorAll('.sandbox-panel');

    sandboxTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            sandboxTabs.forEach(t => t.classList.remove('active'));
            sandboxPanels.forEach(p => p.classList.remove('active'));

            tab.classList.add('active');
            const targetPanel = tab.getAttribute('data-tab');
            const panelEl = document.getElementById(targetPanel);
            if (panelEl) {
                panelEl.classList.add('active');
            }
        });
    });

    // ----------------------------------------------------
    // 7. Interactive Carousel Slide Widget
    // ----------------------------------------------------
    const carouselSlides = document.querySelector('.carousel-slides');
    const slides = document.querySelectorAll('.carousel-slide');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dots = document.querySelectorAll('.carousel-dots .dot');
    
    let currentSlide = 0;
    const totalSlides = slides.length;

    function updateCarousel() {
        if (!carouselSlides) return;
        carouselSlides.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Update Buttons
        if (prevBtn && nextBtn) {
            prevBtn.disabled = currentSlide === 0;
            nextBtn.disabled = currentSlide === totalSlides - 1;
        }

        // Update Dots
        dots.forEach((dot, idx) => {
            if (idx === currentSlide) {
                dot.classList.add('active');
            } else {
                dot.classList.remove('active');
            }
        });
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', () => {
            if (currentSlide < totalSlides - 1) {
                currentSlide++;
                updateCarousel();
            }
        });
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', () => {
            if (currentSlide > 0) {
                currentSlide--;
                updateCarousel();
            }
        });
    }

    dots.forEach((dot, idx) => {
        dot.addEventListener('click', () => {
            currentSlide = idx;
            updateCarousel();
        });
    });

    // Initialize carousel buttons state
    updateCarousel();

    // ----------------------------------------------------
    // 8. Clipboard Copies (Emails / Captions / Toast Notifications)
    // ----------------------------------------------------
    const toast = document.getElementById('toast');
    const copyCaptionBtn = document.getElementById('copy-caption-btn');
    const captionText = document.getElementById('caption-text');

    window.copyContactDetail = function(text, message) {
        navigator.clipboard.writeText(text).then(() => {
            showToast(message || 'Copied to clipboard!');
        }).catch(err => {
            console.error('Could not copy text: ', err);
        });
    };

    if (copyCaptionBtn && captionText) {
        copyCaptionBtn.addEventListener('click', () => {
            navigator.clipboard.writeText(captionText.innerText).then(() => {
                showToast('Caption copy successful! ✨');
            });
        });
    }

    function showToast(message) {
        if (!toast) return;
        toast.innerText = message;
        toast.classList.add('show');
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // ----------------------------------------------------
    // 9. Photo upload logic has been deprecated (direct photo rendering used)
    // ----------------------------------------------------

    // ----------------------------------------------------
    // 10. Contact Form Logic & Validation
    // ----------------------------------------------------
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm && formFeedback) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const message = document.getElementById('form-message').value.trim();
            
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;

            // Simple validation
            if (!name || !email || !message) {
                formFeedback.innerText = 'Please fill out all fields.';
                formFeedback.className = 'form-feedback error';
                return;
            }

            // Simulate sending message (Premium UX feedback)
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Sending... <i class="fa-solid fa-spinner fa-spin"></i>';
            formFeedback.style.display = 'none';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
                
                // Show success message
                formFeedback.innerText = 'Thank you! Your message has been sent. Daksh will reply soon! 🚀';
                formFeedback.className = 'form-feedback success';
                
                // Reset form
                contactForm.reset();
            }, 1800);
        });
    }
});

// ----------------------------------------------------
// 11. Project Details Modal Database & Controller
// ----------------------------------------------------
const projectDatabase = {
    'canva': {
        title: 'Canva Social Media Designs',
        tag: 'Creative Suite / Graphic Design',
        description: 'Creating high-impact visual posts tailored to target audiences. Focused on typography grids, balance, and modern Gen Z visual cues to drive high conversion rates and bookmark saves.',
        bullets: [
            'Designed a cohesive 3-row grid layout for client brand announcements.',
            'Optimized typographic hierarchy resulting in a 40% increase in graphic readability.',
            'Created pre-assembled templates for rapid content distribution.'
        ],
        outcomes: 'Drove 2x bookmark rate by placing micro-data blocks inside digestible design slides.',
        tools: 'Canva, Adobe Express, Font Matcher'
    },
    'edu-post': {
        title: 'Educational Instagram Concepts',
        tag: 'Creative Suite / Content Creation',
        description: 'Designing educational carousels that explain complex computing concepts, marketing tactics, or design processes in simple visual terms. We focus on low cognitive load and high shares.',
        bullets: [
            'Created an Instagram series translating "How Search Engines Index Pages" into visual flowchart paths.',
            'Integrated gamified "Find the bug" slide formats to maximize comment loops.',
            'Established clean pastel-on-dark branding colors matching digital aesthetic trends.'
        ],
        outcomes: 'Averaged 400+ shares per concept post with high student tag-ins.',
        tools: 'Canva, Draw.io, Figma'
    },
    'reels': {
        title: 'Reel Editing Projects',
        tag: 'Creative Suite / Video Editing',
        description: 'Highly paced vertical video edits with synchronized captions, zoom cuts, transition impacts, and audio trend pacing. The goal is to capture high-retention indices (retaining >60% view rate past 3s).',
        bullets: [
            'Edited high-retention reel edits using CapCut and Premiere Pro.',
            'Programmed color-changing keyframe captions synced directly to sound beats.',
            'Leveraged viral audio structures to trigger search recommendation placement.'
        ],
        outcomes: 'Generated over 100k views collectively on collaborative reels.',
        tools: 'CapCut Pro, Premiere Pro, Audacity, Speech-to-Text APIs'
    },
    'writing': {
        title: 'Content Writing Samples',
        tag: 'Tech / Writing',
        description: 'Writing brand captions, threads, and short-form posts combining technical logic with persuasive storytelling. Crafting hooks that trigger curiosity and bodies packed with instant value.',
        bullets: [
            'Drafted 10+ SEO-optimized templates for LinkedIn career updates.',
            'Constructed a 5-step viral thread model summarizing algorithm updates.',
            'Formulated specific captions prioritizing line breaks for clean readability.'
        ],
        outcomes: 'Boosted reader click-through rates (CTR) on bio links by 18%.',
        tools: 'Google Docs, Grammarly, Headline Analyzers, Notion'
    },
    'campaign': {
        title: 'Social Media Campaigns',
        tag: 'Growth / Strategy',
        description: 'Formulating end-to-end launching strategies, student enrollment pipelines, and placement awareness drives. Connecting branding assets with structured distribution timelines.',
        bullets: [
            'Created a Graphic Era Student Campaign targeting freshmen registrations.',
            'Mapped community channels (WhatsApp, Telegram, and Instagram) for coordinated announcements.',
            'Drafted visual guidelines to ensure brand identity consistency.'
        ],
        outcomes: 'Increased workshop attendance by 45% using structured post scheduling.',
        tools: 'Notion Workspace, Slack, Google Sheets'
    },
    'growth-case': {
        title: 'Growth Strategy Case Studies',
        tag: 'Growth / Strategy',
        description: 'Analytical audits examining brand metrics, retention curves, drop-off rates, and organic virality factors. Applying technical database logic to optimize performance matrices.',
        bullets: [
            'Analyzed account reach panels to identify peak engagement time slots.',
            'Conducted A/B testing on video hooks to locate content drop-offs.',
            'Built growth funnels linking organic views directly to landing pages.'
        ],
        outcomes: 'Formulated a reusable playbook reducing acquisition costs (CAC) by 30%.',
        tools: 'Instagram Analytics, Google Analytics, Excel, Chart.js'
    }
};

window.openProjectModal = function(projectId) {
    const modal = document.getElementById('project-modal');
    const contentArea = document.getElementById('modal-content-area');
    const project = projectDatabase[projectId];

    if (!modal || !contentArea || !project) return;

    // Build Modal Content
    contentArea.innerHTML = `
        <div class="modal-detail-header">
            <span class="modal-detail-tag">${project.tag}</span>
            <h3>${project.title}</h3>
        </div>
        <div class="modal-detail-body">
            <p>${project.description}</p>
            
            <h5>Key Project Tasks</h5>
            <ul>
                ${project.bullets.map(b => `<li>${b}</li>`).join('')}
            </ul>

            <h5>Metrics & Growth Outcome</h5>
            <p><strong>${project.outcomes}</strong></p>

            <h5 style="margin-top: 20px;">Tools & Technologies</h5>
            <div class="project-skills" style="margin-top: 10px;">
                ${project.tools.split(', ').map(t => `<span>${t}</span>`).join('')}
            </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden'; // Stop background scrolling
};

window.closeProjectModal = function() {
    const modal = document.getElementById('project-modal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto'; // Restore scrolling
    }
};

// Close modal on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
    }
});
