/**
 * Custom Portfolio JavaScript
 * Author: Mauricio Ramirez L.
 * Year: 2026
 */

(function() {
    'use strict';

    // ========== Mobile Navigation Toggle ==========
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const navLinks = document.querySelectorAll('.nav-link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
                navMenu.classList.remove('active');
            }
        });
    }

    // ========== Smooth Scrolling ==========
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    const offsetTop = target.offsetTop - 70;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    // ========== Active Navigation on Scroll ==========
    const sections = document.querySelectorAll('section[id]');
    
    function activateNavOnScroll() {
        const scrollY = window.pageYOffset;

        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            const navLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (navLink) {
                if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                    navLink.classList.add('active');
                } else {
                    navLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', activateNavOnScroll);

    // ========== Typing Effect ==========
    const typedTextElement = document.querySelector('.typing-text');
    
    if (typedTextElement) {
        const texts = [
            'Back-End Software Engineer',
            '.NET & Java Developer',
            'Microservices Architect',
            'AI-Augmented Developer',
            'InfoSec Explorer'
        ];
        
        let textIndex = 0;
        let charIndex = 0;
        let isDeleting = false;
        let typingSpeed = 100;

        function type() {
            const currentText = texts[textIndex];
            
            if (isDeleting) {
                typedTextElement.textContent = currentText.substring(0, charIndex - 1);
                charIndex--;
                typingSpeed = 50;
            } else {
                typedTextElement.textContent = currentText.substring(0, charIndex + 1);
                charIndex++;
                typingSpeed = 100;
            }

            if (!isDeleting && charIndex === currentText.length) {
                isDeleting = true;
                typingSpeed = 2000;
            } else if (isDeleting && charIndex === 0) {
                isDeleting = false;
                textIndex = (textIndex + 1) % texts.length;
                typingSpeed = 500;
            }

            setTimeout(type, typingSpeed);
        }

        // Start typing effect
        setTimeout(type, 1000);
    }

    // ========== Project Filtering ==========
    const filterButtons = document.querySelectorAll('.filter-btn');
    const projectsGrid = document.querySelector('.projects-grid');

    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');

            const filterValue = button.getAttribute('data-filter');

            projectsGrid.querySelectorAll('.project-card').forEach(card => {
                const categories = card.dataset.category.split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'scale(1)';
                    }, 10);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ========== Scroll Animations ==========
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.stat-card, .tech-category, .timeline-item, .project-card, .skill-category, .contact-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // ========== Load Projects ==========
    function createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        card.dataset.category = project.categories.join(' ');

        const image = document.createElement('div');
        image.className = 'project-image';
        if (project.pinned) {
            image.appendChild(createElement('span', 'project-badge', '★ Pinned'));
        }
        image.appendChild(createElement('span', 'project-lang', project.language));

        const overlay = document.createElement('div');
        overlay.className = 'project-overlay';
        const icon = document.createElement('i');
        icon.className = `bx ${project.icon}`;
        overlay.appendChild(icon);
        image.appendChild(overlay);

        const content = document.createElement('div');
        content.className = 'project-content';
        const tags = document.createElement('div');
        tags.className = 'project-tags';
        project.tags.forEach(tag => tags.appendChild(createElement('span', '', tag)));
        if (project.stars) {
            tags.appendChild(createElement('span', 'star', `⭐${project.stars}`));
        }
        content.appendChild(tags);
        content.appendChild(createElement('h3', '', project.name));
        content.appendChild(createElement('p', '', project.description));

        const links = document.createElement('div');
        links.className = 'project-links';
        const link = document.createElement('a');
        const repositoryUrl = new URL(project.url);
        if (repositoryUrl.protocol !== 'https:') {
            throw new TypeError(`Project URL must use HTTPS: ${project.url}`);
        }
        link.href = repositoryUrl.href;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        const githubIcon = document.createElement('i');
        githubIcon.className = 'bx bxl-github';
        link.append(githubIcon, ' View Code');
        links.appendChild(link);
        content.appendChild(links);
        card.append(image, content);
        return card;
    }

    function createElement(tag, className, text) {
        const element = document.createElement(tag);
        if (className) element.className = className;
        element.textContent = text;
        return element;
    }

    async function loadProjects() {
        try {
            const response = await fetch('projects.json');
            if (!response.ok) throw new Error(`HTTP ${response.status}`);
            const projects = await response.json();
            if (!Array.isArray(projects)) throw new TypeError('projects.json must contain an array');

            const cards = projects.map(createProjectCard);
            projectsGrid.replaceChildren(...cards);
            cards.forEach(card => {
                card.style.opacity = '0';
                card.style.transform = 'translateY(30px)';
                card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
                observer.observe(card);
            });
        } catch (error) {
            console.error('Failed to load projects:', error);
            projectsGrid.textContent = 'Projects could not be loaded.';
        }
    }

    loadProjects();

    // ========== Skill Bar Animation ==========
    const skillBars = document.querySelectorAll('.skill-fill');
    
    const skillObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const width = entry.target.style.width;
                entry.target.style.width = '0';
                setTimeout(() => {
                    entry.target.style.width = width;
                }, 100);
                skillObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillBars.forEach(bar => {
        skillObserver.observe(bar);
    });

    // ========== Navbar Background on Scroll ==========
    const navbar = document.querySelector('.navbar');
    
    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
        } else {
            navbar.style.boxShadow = '0 1px 3px rgba(0, 0, 0, 0.1)';
        }
    }

    window.addEventListener('scroll', handleNavbarScroll);

    // ========== Initialize on Load ==========
    window.addEventListener('load', () => {
        activateNavOnScroll();
        handleNavbarScroll();
    });

    // ========== Prevent Animation on Page Load ==========
    window.addEventListener('load', () => {
        document.body.classList.add('loaded');
    });

})();
