import React, { useEffect } from 'react';

import PixelBlast from './PixelBlast';
import IconSphere from './IconSphere';

function App() {
    useEffect(() => {
        // Smooth scrolling
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            });
        });

        // Navbar scroll effect
        const navbar = document.querySelector('.navbar');
        const handleScroll = () => {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll);

        // Intersection Observer
        const observerOptions = { threshold: 0.1 };
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);

        document.querySelectorAll('.section').forEach(section => {
            section.style.opacity = '0';
            section.style.transform = 'translateY(30px)';
            section.style.transition = 'all 0.8s ease-out';
            observer.observe(section);
        });

        document.querySelectorAll('.project-card, .skill-category').forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = 'all 0.6s ease-out';
            card.style.transitionDelay = `${index * 0.1}s`;
            observer.observe(card);
        });

        return () => {
            window.removeEventListener('scroll', handleScroll);
            // Cleanup observer if needed
        };
    }, []);

    const [theme, setTheme] = React.useState('dark');

    useEffect(() => {
        document.documentElement.setAttribute('data-theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    const toggleMenu = () => {
        const navLinks = document.querySelector('.nav-links');
        const hamburger = document.querySelector('.hamburger');
        navLinks.classList.toggle('active');
        hamburger.classList.toggle('active');
        const icon = hamburger.querySelector('i');
        if (navLinks.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    };

    return (
        <div>
            {/* Navigation */}
            <nav className="navbar">
                <div className="container nav-container">
                    <a href="#" className="logo">YM<span className="dot">.</span></a>
                    <ul className="nav-links">
                        <li><a href="#about">About</a></li>
                        <li><a href="#skills">Skills</a></li>
                        <li><a href="#projects">Projects</a></li>
                        <li><a href="#contact" className="btn btn-primary">Contact Me</a></li>
                    </ul>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                        <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle Theme">
                            {theme === 'dark' ? <i className="fas fa-sun"></i> : <i className="fas fa-moon"></i>}
                        </button>
                        <div className="hamburger" onClick={toggleMenu}>
                            <i className="fas fa-bars"></i>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <header className="hero">
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0 }}>
                    <PixelBlast
                        variant="square"
                        pixelSize={4}
                        color={theme === 'dark' ? "#B19EEF" : "#2ecc71"}
                        patternScale={2}
                        patternDensity={1}
                        pixelSizeJitter={0}
                        enableRipples
                        rippleSpeed={0.4}
                        rippleThickness={0.12}
                        rippleIntensityScale={1.5}
                        liquid={false}
                        liquidStrength={0.12}
                        liquidRadius={1.2}
                        liquidWobbleSpeed={5}
                        speed={0.5}
                        edgeFade={0.25}
                        transparent
                    />
                </div>
                <div className="container hero-content">
                    <span className="greeting">Hello, I'm</span>
                    <h1 className="hero-title">Yudhajeet</h1>
                    <p className="hero-subtitle">Cloud & Web Developer <span className="divider">|</span> AWS <span className="divider">|</span> MERN <span className="divider">|</span> Automation</p>
                    <div className="hero-btns">
                        <a href="#projects" className="btn btn-primary">View Work</a>
                        <a href="#contact" className="btn btn-outline">Let's Talk</a>
                    </div>
                </div>
                <div className="scroll-down">
                    <div className="mouse">
                        <div className="wheel"></div>
                    </div>
                    <div className="arrows">
                        <span className="arrow-down"></span>
                        <span className="arrow-down"></span>
                        <span className="arrow-down"></span>
                    </div>
                </div>
            </header>

            {/* About Section with Lanyard */}
            <section id="about" className="section about" style={{ position: 'relative', overflow: 'hidden' }}>
                <div className="container" style={{ position: 'relative', zIndex: 1, pointerEvents: 'none' }}>
                    <h2 className="section-title doto-header">About Me</h2>
                    <div className="about-content" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
                        <div className="about-text" style={{ pointerEvents: 'auto', maxWidth: '800px', textAlign: 'center' }}>
                            <p>
                                I’m a Computer Science student at <strong>Lovely Professional University (LPU)</strong> who enjoys building
                                <strong>scalable cloud systems</strong> and <strong>modern web applications</strong>. I focus on creating solutions that are
                                reliable, efficient, and designed with real-world use in mind.
                            </p>
                            <p>
                                My work revolves around cloud computing and full-stack development, primarily using <strong>AWS</strong> and the
                                <strong>MERN stack</strong>. I like working on projects that involve <strong>system design</strong>,
                                <strong>automation</strong>, and <strong>performance optimization</strong>, and I’m always curious about how
                                large-scale applications are built and maintained.
                            </p>
                            <p>
                                I’m motivated by turning complex ideas into clean, practical implementations and continuously
                                improving my skills by building and experimenting with new technologies.
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Skills Section */}
            <section id="skills" className="section skills">
                <div className="container">
                    <h2 className="section-title doto-header">Technical Skills</h2>
                    <IconSphere />
                    <div className="skills-grid">
                        <div className="skill-category">
                            <h3>Frontend & Backend</h3>
                            <div className="skill-tags">
                                <span><i className="fab fa-html5"></i> HTML5</span>
                                <span><i className="fab fa-css3-alt"></i> CSS3</span>
                                <span><i className="fab fa-js"></i> JavaScript</span>
                                <span><i className="fab fa-react"></i> React.js</span>
                                <span><i className="fab fa-node"></i> Node.js</span>
                                <span><i className="fas fa-server"></i> Express</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Cloud & DevOps</h3>
                            <div className="skill-tags">
                                <span><i className="fab fa-aws"></i> AWS</span>
                                <span><i className="fab fa-git-alt"></i> Git & GitHub</span>
                                <span><i className="fab fa-linux"></i> Linux</span>
                                <span><i className="fas fa-dharmachakra"></i> Kubernetes</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Database & Automation</h3>
                            <div className="skill-tags">
                                <span><i className="fas fa-database"></i> MongoDB</span>
                                <span><i className="fab fa-jenkins"></i> Jenkins</span>
                                <span><i className="fas fa-plug"></i> API Integration</span>
                            </div>
                        </div>
                        <div className="skill-category">
                            <h3>Tools & Technologies</h3>
                            <div className="skill-tags">
                                <span><i className="fas fa-code"></i> VS Code</span>
                                <span><i className="fas fa-bolt"></i> Vite</span>
                                <span><i className="fas fa-caret-up"></i> Vercel</span>
                                <span><i className="fas fa-fire"></i> Firebase</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Projects Section */}
            <section id="projects" className="section projects">
                <div className="container">
                    <h2 className="section-title doto-header">Featured Projects</h2>
                    <div className="projects-grid">
                        {/* Project 1 */}
                        <article className="project-card">
                            <div className="card-content">
                                <div className="card-header">
                                    <i className="fas fa-shield-alt card-icon"></i>
                                    <h3>Cloud-Based API Abuse & Bot Detection Engine</h3>
                                </div>
                                <p>Built a cloud-based API abuse and bot detection engine that analyzes real-time traffic patterns to identify malicious behavior and automatically enforces rate limiting and blocking policies to protect backend services.</p>
                                <div className="card-tags">
                                    <span>Cloud Security</span>
                                    <span>API</span>
                                    <span>Real-time Analysis</span>
                                    <span>Bot Detection</span>
                                </div>
                            </div>
                        </article>

                        {/* Project 2 */}
                        <article className="project-card">
                            <div className="card-content">
                                <div className="card-header">
                                    <i className="fas fa-chart-line card-icon"></i>
                                    <h3>Privacy-First Cloud Analytics Platform</h3>
                                </div>
                                <p>Designed a privacy-first cloud analytics platform that processes user data in-memory and stores only anonymized, aggregated metrics, eliminating persistent storage of raw sensitive data.</p>
                                <div className="card-tags">
                                    <span>Privacy Engineering</span>
                                    <span>Cloud Analytics</span>
                                    <span>In-Memory Processing</span>
                                </div>
                            </div>
                        </article>

                        {/* Project 3 */}
                        <article className="project-card">
                            <div className="card-content">
                                <div className="card-header">
                                    <i className="fas fa-toggle-on card-icon"></i>
                                    <h3>Cloud-Controlled Feature Flag Engine</h3>
                                </div>
                                <p>Built a centralized feature flag and experimentation service enabling real-time feature toggles, gradual rollouts, A/B testing, and automated rollbacks without redeployment.</p>
                                <div className="card-tags">
                                    <span>Feature Flags</span>
                                    <span>DevOps</span>
                                    <span>A/B Testing</span>
                                    <span>Cloud</span>
                                </div>
                            </div>
                        </article>
                    </div>
                </div>
            </section>

            {/* Contact Section */}
            <section id="contact" className="section contact">
                <div className="container">
                    <h2 className="section-title doto-header">Get In Touch</h2>
                    <p className="contact-subtitle">Have a project in mind or just want to say hi?</p>

                    <div className="contact-links">
                        <a href="mailto:yudhajeetmanna91@gmail.com" className="contact-item">
                            <i className="fas fa-envelope"></i>
                            <span>yudhajeetmanna91@gmail.com</span>
                        </a>
                        <a href="https://linkedin.com/in/yourname" target="_blank" className="contact-item">
                            <i className="fab fa-linkedin"></i>
                            <span>LinkedIn</span>
                        </a>
                        <a href="https://github.com/yourusername" target="_blank" className="contact-item">
                            <i className="fab fa-github"></i>
                            <span>GitHub</span>
                        </a>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="footer">
                <div className="container">
                    <p>&copy; 2026 Yudhajeet. All Rights Reserved.</p>

                </div>
            </footer>
        </div>
    );
}

export default App;
