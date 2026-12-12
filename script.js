// --- MOBILE NAV HAMBURGER MENU ---
            const hamburger = document.getElementById('hamburger');
            const navLinks = document.querySelector('.nav-links');

            hamburger.addEventListener('click', () => {
                hamburger.classList.toggle('active');
                navLinks.classList.toggle('active');
            });

            // Close nav menu when clicking links
            document.querySelectorAll('.nav-links a').forEach(link => {
                link.addEventListener('click', () => {
                    hamburger.classList.remove('active');
                    navLinks.classList.remove('active');
                });
            });

            // --- DARK / LIGHT MODE TOGGLE ---
            const themeToggle = document.getElementById('themeToggle');
            const icon = themeToggle.querySelector('i');

            themeToggle.addEventListener('click', () => {
                if (document.documentElement.getAttribute('data-theme') === 'dark') {
                    document.documentElement.removeAttribute('data-theme');
                    icon.className = 'fas fa-moon';
                } else {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    icon.className = 'fas fa-sun';
                }
            });

            // --- TYPING ANIMATION ---
            const roles = ["BCA Student.", "Web Developer.", "Graphic Designer."];
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            const typingSpeed = 100;
            const erasingSpeed = 50;
            const delayBetweenRoles = 2000;
            const typingTextSpan = document.querySelector('.typing-text');

            function type() {
                const currentRole = roles[roleIndex];
                if (isDeleting) {
                    typingTextSpan.textContent = currentRole.substring(0, charIndex - 1);
                    charIndex--;
                } else {
                    typingTextSpan.textContent = currentRole.substring(0, charIndex + 1);
                    charIndex++;
                }

                if (!isDeleting && charIndex === currentRole.length) {
                    isDeleting = true;
                    setTimeout(type, delayBetweenRoles);
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    setTimeout(type, 500);
                } else {
                    setTimeout(type, isDeleting ? erasingSpeed : typingSpeed);
                }
            }
            document.addEventListener("DOMContentLoaded", () => setTimeout(type, 500));

            // --- SKILLS TABS (Technical / Soft) ---
            const skillTabBtns = document.querySelectorAll('.skills-tab-btn');
            const technicalSkills = document.getElementById('technical-skills');
            const softSkills = document.getElementById('soft-skills');

            skillTabBtns.forEach(btn => {
                btn.addEventListener('click', () => {
                    skillTabBtns.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');

                    if (btn.dataset.tab === 'technical') {
                        technicalSkills.style.display = 'block';
                        softSkills.style.display = 'none';
                    } else {
                        technicalSkills.style.display = 'none';
                        softSkills.style.display = 'grid';
                    }
                });
            });

            // --- INTERSECTION OBSERVER (Fade-in & Skill Progress) ---
            const sections = document.querySelectorAll('.fade-in');
            const skillBars = document.querySelectorAll('.bar-inner');

            const observerOptions = {
                threshold: 0.15,
                rootMargin: "0px 0px -50px 0px"
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if(entry.isIntersecting) {
                        entry.target.classList.add('appear');
                        
                        // If target is the skills section, animate skill bars
                        if(entry.target.id === 'skills') {
                            skillBars.forEach(bar => {
                                bar.style.width = bar.getAttribute('data-progress');
                            });
                        }
                        observer.unobserve(entry.target);
                    }
                });
            }, observerOptions);

            sections.forEach(section => observer.observe(section));

            // --- SCROLL PROGRESS LINE ---
            const scrollProgress = document.getElementById('scrollProgress');
            let progressTicking = false;

            function updateScrollProgress() {
                const scrollable = document.documentElement.scrollHeight - window.innerHeight;
                const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
                scrollProgress.style.transform = 'scaleX(' + progress + ')';
                progressTicking = false;
            }

            window.addEventListener('scroll', () => {
                if (!progressTicking) {
                    window.requestAnimationFrame(updateScrollProgress);
                    progressTicking = true;
                }
            }, { passive: true });
            window.addEventListener('resize', updateScrollProgress);
            window.addEventListener('load', updateScrollProgress);
            updateScrollProgress();