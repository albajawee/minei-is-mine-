import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
      if (window.scrollY > 100) navbar?.classList.add('bg-black/80');
      else navbar?.classList.remove('bg-black/80');
    };
    window.addEventListener('scroll', onScroll);

    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileMenu = document.getElementById('mobile-menu');
    const toggleMenu = () => {
      if (!mobileMenu) return;
      mobileMenu.classList.toggle('hidden');
      const icon = mobileMenuButton?.querySelector('i');
      if (mobileMenu.classList.contains('hidden')) icon && (icon.className = 'fas fa-bars text-xl');
      else icon && (icon.className = 'fas fa-times text-xl');
    };
    mobileMenuButton?.addEventListener('click', toggleMenu);

    const anchors = document.querySelectorAll('a[href^="#"]');
    const onAnchorClick = (e) => {
      const targetSel = e.currentTarget.getAttribute('href');
      if (!targetSel) return;
      const target = document.querySelector(targetSel);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        mobileMenu?.classList.add('hidden');
        const icon = mobileMenuButton?.querySelector('i');
        if (icon) icon.className = 'fas fa-bars text-xl';
      }
    };
    anchors.forEach(a => a.addEventListener('click', onAnchorClick));

    const subtitleElement = document.getElementById('hero-subtitle');
    const text = 'Software & AI Engineer';
    let index = 0;
    const typeWriter = () => {
      if (!subtitleElement) return;
      if (index < text.length) {
        subtitleElement.innerHTML += text.charAt(index);
        index++;
        setTimeout(typeWriter, 100);
      }
    };
    const typeTimeout = setTimeout(typeWriter, 1000);

    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = () => {
      const windowHeight = window.innerHeight;
      for (let i = 0; i < revealElements.length; i++) {
        const el = revealElements[i];
        const rect = el.getBoundingClientRect();
        const elementTop = rect.top;
        const elementVisible = 100;
        if (elementTop < windowHeight - elementVisible) el.classList.add('active');
      }
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    const onCardEnter = () => {};
    const onCardLeave = (card) => () => {
      card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
    };
    const onCardMove = (card) => (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const { width, height } = rect;
      const rotateX = (y / height - 0.5) * -25;
      const rotateY = (x / width - 0.5) * 25;
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
    };
    const cards = document.querySelectorAll('.skill-card, .project-card');
    cards.forEach(card => {
      card.addEventListener('mouseenter', onCardEnter);
      card.addEventListener('mouseleave', onCardLeave(card));
      card.addEventListener('mousemove', onCardMove(card));
    });

    const canvas = document.getElementById('hero-canvas');
    const ctx = canvas?.getContext('2d');
    let particlesArray = [];

    const setCanvasSize = () => {
      const homeSection = document.getElementById('home');
      if (!canvas || !homeSection) return;
      canvas.width = homeSection.clientWidth;
      canvas.height = homeSection.clientHeight;
    };

    function Particle(x, y, directionX, directionY, size, color) {
      this.x = x; this.y = y; this.directionX = directionX; this.directionY = directionY; this.size = size; this.color = color;
      this.draw = function () {
        if (!ctx) return;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = 'rgba(102, 126, 234, 0.4)';
        ctx.fill();
      };
      this.update = function () {
        if (!canvas) return;
        if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
        this.x += this.directionX; this.y += this.directionY; this.draw();
      };
    }

    const init = () => {
      setCanvasSize();
      particlesArray = [];
      if (!canvas) return;
      const numberOfParticles = (canvas.height * canvas.width) / 12000;
      for (let i = 0; i < numberOfParticles; i++) {
        const size = Math.random() * 2 + 1;
        const x = Math.random() * ((canvas.width - size * 2) - (size * 2)) + size * 2;
        const y = Math.random() * ((canvas.height - size * 2) - (size * 2)) + size * 2;
        const directionX = Math.random() * 0.4 - 0.2;
        const directionY = Math.random() * 0.4 - 0.2;
        const color = 'rgba(102, 126, 234, 0.4)';
        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
      }
    };

    const connect = () => {
      if (!ctx || !canvas) return;
      for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
          const dx = particlesArray[a].x - particlesArray[b].x;
          const dy = particlesArray[a].y - particlesArray[b].y;
          const distance = dx * dx + dy * dy;
          if (distance < (canvas.width / 8) * (canvas.height / 8)) {
            const opacityValue = 1 - distance / 25000;
            ctx.strokeStyle = `rgba(118, 75, 162, ${opacityValue})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
            ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
            ctx.stroke();
          }
        }
      }
    };

    let rafId;
    const animate = () => {
      if (!ctx || !canvas) return;
      rafId = window.requestAnimationFrame(animate);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (let i = 0; i < particlesArray.length; i++) particlesArray[i].update();
      connect();
    };

    const onResize = () => { init(); };
    window.addEventListener('resize', onResize);
    init();
    animate();

    return () => {
      window.removeEventListener('scroll', onScroll);
      mobileMenuButton?.removeEventListener('click', toggleMenu);
      anchors.forEach(a => a.removeEventListener('click', onAnchorClick));
      window.removeEventListener('scroll', revealOnScroll);
      cards.forEach(card => {
        card.removeEventListener('mouseenter', onCardEnter);
        card.removeEventListener('mouseleave', onCardLeave(card));
        card.removeEventListener('mousemove', onCardMove(card));
      });
      window.removeEventListener('resize', onResize);
      if (rafId) window.cancelAnimationFrame(rafId);
      clearTimeout(typeTimeout);
    };
  }, []);

  return (
    <>
        <header className="fixed top-0 w-full z-50 glass border-b border-white/10 transition-all duration-300" id="navbar">
          <nav className="container mx-auto px-6 py-4">
            <div className="flex justify-between items-center">
              <a href="#" className="text-xl font-bold text-gradient-primary hover:scale-105 transition-transform">Mohammed Albajawee</a>
              <div className="hidden md:flex items-center space-x-8">
                <a href="#about" className="nav-link text-gray-300 hover:text-white transition-all duration-300 relative group focus-ring">
                  About
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#skills" className="nav-link text-gray-300 hover:text-white transition-all duration-300 relative group focus-ring">
                  Skills
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#projects" className="nav-link text-gray-300 hover:text-white transition-all duration-300 relative group focus-ring">
                  Projects
                  <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full"></span>
                </a>
                <a href="#contact" className="btn-primary focus-ring"><i className="fas fa-paper-plane"></i>Contact</a>
              </div>
              <button id="mobile-menu-button" className="md:hidden text-white p-2 rounded-lg glass hover:bg-white/10 transition-colors focus-ring" aria-label="Toggle menu">
                <i className="fas fa-bars text-xl"></i>
              </button>
            </div>
            <div id="mobile-menu" className="hidden md:hidden mt-4 glass rounded-xl p-4 mobile-stack">
              <a href="#about" className="block py-3 px-4 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all focus-ring">About</a>
              <a href="#skills" className="block py-3 px-4 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all focus-ring">Skills</a>
              <a href="#projects" className="block py-3 px-4 text-gray-300 hover:text-white hover:bg-white/10 rounded-lg transition-all focus-ring">Projects</a>
              <a href="#contact" className="block py-3 px-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg text-center font-semibold hover:from-blue-600 hover:to-purple-700 transition-all focus-ring">Contact</a>
            </div>
          </nav>
        </header>
        <main className="container mx-auto px-6">
          <section id="home" className="min-h-screen flex flex-col items-center justify-center text-center relative py-20 overflow-hidden">
            <canvas id="hero-canvas" className="absolute top-0 left-0 w-full h-full z-[-1] opacity-60"></canvas>
            <div className="animate-fade-in z-10">
              <div className="absolute top-10 left-10 w-20 h-20 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20 animate-float"></div>
              <div className="absolute top-32 right-20 w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '2s' }}></div>
              <div className="absolute bottom-32 left-20 w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-20 animate-float" style={{ animationDelay: '4s' }}></div>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight">
                <span className="block text-white animate-slide-up">Mohammed Albajawee</span>
                <span className="block text-gradient-primary animate-slide-up" style={{ animationDelay: '0.2s' }} id="hero-subtitle"></span>
              </h1>
              <p className="max-w-4xl mx-auto text-lg md:text-xl lg:text-2xl text-gray-300 mb-12 leading-relaxed animate-slide-up" style={{ animationDelay: '0.4s' }}>
                I build <span className="text-gradient-accent font-semibold">intelligent</span>, high-impact solutions across <span className="text-gradient-accent font-semibold">AI</span>, web, and mobile platforms, transforming complex challenges into <span className="text-gradient-accent font-semibold">powerful</span> and robust software experiences.
              </p>
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center animate-slide-up" style={{ animationDelay: '0.6s' }}>
                <a href="#projects" className="btn-primary group"><i className="fas fa-rocket"></i><span>View My Work</span><i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i></a>
                <a href="#contact" className="px-8 py-4 glass rounded-xl text-white font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 focus-ring flex items-center gap-2"><i className="fas fa-comments"></i>Get In Touch</a>
              </div>
              <div className="flex justify-center space-x-6 mt-16 animate-slide-up" style={{ animationDelay: '0.8s' }}>
                <a href="https://github.com/albajawee" target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 focus-ring" aria-label="GitHub"><i className="fab fa-github text-xl"></i></a>
                <a href="https://www.linkedin.com/in/muhammad-bj-773m/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 focus-ring" aria-label="LinkedIn"><i className="fab fa-linkedin text-xl"></i></a>
                <a href="/404.html" className="w-12 h-12 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 focus-ring" aria-label="Twitter"><i className="fab fa-twitter text-xl"></i></a>
                <a href="https://instagram.com/al_bajawee.dev" target="_blank" rel="noopener noreferrer" className="w-12 h-12 glass rounded-full flex items-center justify-center text-gray-400 hover:text-white hover:scale-110 transition-all duration-300 focus-ring" aria-label="Email"><i className="fas fa-envelope text-xl"></i></a>
              </div>
            </div>
          </section>

          <section id="about" className="py-32 reveal">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">About <span className="text-gradient-primary">Me</span></h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full"></div>
              </div>
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-6">
                  <p className="text-lg lg:text-xl text-gray-300 leading-relaxed">I am a <span className="text-gradient-accent font-semibold">driven and versatile software engineer</span> with a strong foundation in Artificial Intelligence and full-stack development. My experience spans from developing advanced AI systems with Python and MATLAB for real-world applications like drone surveillance.</p>
                  <p className="text-lg lg:text-xl text-gray-300 leading-relaxed">I excel at building <span className="text-gradient-accent font-semibold">robust desktop applications</span> with Java and creating modern web and mobile experiences using React and Kotlin. I thrive on solving complex problems and delivering high-quality, performant software that makes a real impact.</p>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
                    <div className="text-center glass-card rounded-xl p-6 glow-box"><div className="text-3xl font-bold text-gradient-primary">5+</div><div className="text-sm text-gray-400 mt-1">Years Experience</div></div>
                    <div className="text-center glass-card rounded-xl p-6 glow-box"><div className="text-3xl font-bold text-gradient-primary">20+</div><div className="text-sm text-gray-400 mt-1">Projects Completed</div></div>
                    <div className="text-center glass-card rounded-xl p-6 glow-box"><div className="text-3xl font-bold text-gradient-primary">10+</div><div className="text-sm text-gray-400 mt-1">Technologies</div></div>
                    <div className="text-center glass-card rounded-xl p-6 glow-box"><div className="text-3xl font-bold text-gradient-primary">10/5</div><div className="text-sm text-gray-400 mt-1">Support</div></div>
                  </div>
                </div> 
                <div className="relative">
                  <div className="glass-card rounded-2xl p-8 animate-float">
                    <div className="space-y-6">
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center"><i className="fas fa-robot text-white"></i></div><div><h3 className="text-xl font-semibold text-white">AI Specialist</h3><p className="text-gray-400">Machine Learning & Computer Vision</p></div></div>
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center"><i className="fas fa-code text-white"></i></div><div><h3 className="text-xl font-semibold text-white">Full-Stack Developer</h3><p className="text-gray-400">Web & Mobile Applications</p></div></div>
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full flex items-center justify-center"><i className="fas fa-mobile-alt text-white"></i></div><div><h3 className="text-xl font-semibold text-white">Mobile Expert</h3><p className="text-gray-400">iOS & Android Development</p></div></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section id="skills" className="py-32 reveal">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Technical <span className="text-gradient-primary">Skills</span></h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full mb-8"></div>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">A comprehensive toolkit of modern technologies and frameworks</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-blue-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-brain"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-robot text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">AI & Machine Learning</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">Advanced machine learning algorithms, computer vision, neural networks, and intelligent system design.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">Python</span><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">MATLAB</span><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">TensorFlow</span><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-medium">OpenCV</span></div>
                </div>
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-green-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-server"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-green-400 to-blue-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-code text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">Web & Backend</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">Full-stack web development with modern frameworks, scalable architectures, and robust APIs.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">Java</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">JavaScript</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">React</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-medium">Node.js</span></div>
                </div>
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-purple-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-mobile-alt"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-purple-400 to-pink-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-mobile-alt text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">Mobile Development</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">Native and cross-platform mobile applications with intuitive user interfaces and smooth performance.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">Kotlin</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">Swift</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">React Native</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-medium">Flutter</span></div>
                </div>
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-yellow-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-database"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-database text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">Database & Cloud</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">Scalable database design, cloud architecture, and DevOps practices for modern applications.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium">MongoDB</span><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium">PostgreSQL</span><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium">AWS</span><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-medium">Docker</span></div>
                </div>
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-red-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-tools"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-red-400 to-pink-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-tools text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">DevOps & Tools</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">Continuous integration, deployment automation, and development workflow optimization.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium">Git</span><span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium">Jenkins</span><span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium">Kubernetes</span><span className="px-3 py-1 bg-red-500/20 text-red-300 rounded-full text-sm font-medium">Terraform</span></div>
                </div>
                <div className="skill-card glass-card rounded-2xl p-8 relative group">
                  <div className="absolute top-6 right-6 text-4xl text-pink-400 opacity-20 group-hover:opacity-100 transition-opacity"><i className="fas fa-palette"></i></div>
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-gradient-to-r from-pink-400 to-purple-500 rounded-xl flex items-center justify-center mb-4"><i className="fas fa-palette text-white text-2xl"></i></div>
                    <h3 className="text-2xl font-bold text-white mb-3">Design & UX</h3>
                  </div>
                  <p className="text-gray-400 mb-6 leading-relaxed">User-centered design principles, modern UI frameworks, and accessibility best practices.</p>
                  <div className="flex flex-wrap gap-2"><span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm font-medium">Figma</span><span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm font-medium">Tailwind CSS</span><span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm font-medium">Material UI</span><span className="px-3 py-1 bg-pink-500/20 text-pink-300 rounded-full text-sm font-medium">WCAG</span></div>
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="py-32 reveal">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Featured <span className="text-gradient-primary">Projects</span></h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full mb-8"></div>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto">Innovative solutions that showcase technical excellence and creative problem-solving</p>
              </div>
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
                <div className="project-card glass-card rounded-2xl overflow-hidden group">
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-blue-600 to-purple-700 flex items-center justify-center"><i className="fas fa-drone text-6xl text-white opacity-80"></i></div>
                    <div className="absolute top-4 right-4"><span className="px-3 py-1 bg-blue-500/90 text-white rounded-full text-sm font-medium"><i className="fas fa-star mr-1"></i>Featured</span></div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center"><i className="fas fa-robot text-white"></i></div><h3 className="text-2xl font-bold text-white">AI-Powered Drone Tracking</h3></div>
                    <p className="text-gray-400 mb-6 leading-relaxed">Advanced computer vision system using machine learning to automatically detect and track moving targets in real-time from drone footage with 95% accuracy.</p>
                    <div className="flex flex-wrap gap-2 mb-6"><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-mono">Python</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-mono">MATLAB</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-mono">OpenCV</span><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-mono">TensorFlow</span></div>
                    <div className="flex items-center justify-between"><a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-semibold focus-ring"><i className="fab fa-github"></i><span>View Code</span></a><a href="#" className="flex items-center gap-2 text-purple-400 hover:text-purple-300 transition-colors font-semibold focus-ring"><i className="fas fa-external-link-alt"></i><span>Live Demo</span></a></div>
                  </div>
                </div>

                <div className="project-card glass-card rounded-2xl overflow-hidden group">
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-green-600 to-blue-700 flex items-center justify-center"><i className="fas fa-desktop text-6xl text-white opacity-80"></i></div>
                    <div className="absolute top-4 right-4"><span className="px-3 py-1 bg-green-500/90 text-white rounded-full text-sm font-medium"><i className="fas fa-award mr-1"></i>Awarded</span></div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center"><i className="fas fa-building text-white"></i></div><h3 className="text-2xl font-bold text-white">HM-City Desktop App</h3></div>
                    <p className="text-gray-400 mb-6 leading-relaxed">Enterprise-grade desktop application for HM-City with advanced features. Delivered with excellence, earning formal appreciation for quality and performance.</p>
                    <div className="flex flex-wrap gap-2 mb-6"><span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm font-mono">Java</span><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-mono">JavaFX</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-mono">MySQL</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-mono">MVC</span></div>
                    <div className="flex items-center justify-between"><a href="https://www.hmcity.info/" target="_blank" className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors font-semibold focus-ring"><i className="fas fa-globe"></i><span>Visit Website</span></a><a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-semibold focus-ring"><i className="fas fa-certificate"></i><span>Certificate</span></a></div>
                  </div>
                </div>

                <div className="project-card glass-card rounded-2xl overflow-hidden group">
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-purple-600 to-pink-700 flex items-center justify-center"><i className="fas fa-mobile-alt text-6xl text-white opacity-80"></i></div>
                    <div className="absolute top-4 right-4"><span className="px-3 py-1 bg-purple-500/90 text-white rounded-full text-sm font-medium"><i className="fas fa-users mr-1"></i>Popular</span></div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center"><i className="fas fa-pray text-white"></i></div><h3 className="text-2xl font-bold text-white">اذكروني (Athkaroni)</h3></div>
                    <p className="text-gray-400 mb-6 leading-relaxed">Cross-platform mobile application for religious content and reminders. Serving thousands of users with intuitive design and seamless performance.</p>
                    <div className="flex flex-wrap gap-2 mb-6"><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-mono">Kotlin</span><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-mono">Swift</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-mono">Firebase</span><span className="px-3 py-1 bg-orange-500/20 text-orange-300 rounded-full text-sm font-mono">Material Design</span></div>
                    <div className="flex items-center justify-between"><a href="#" className="flex items-center gap-2 text-green-400 hover:text-green-300 transition-colors font-semibold focus-ring"><i className="fab fa-google-play"></i><span>Google Play</span></a><a href="#" className="flex items-center gap-2 text-blue-400 hover:text-blue-300 transition-colors font-semibold focus-ring"><i className="fab fa-app-store"></i><span>App Store</span></a></div>
                  </div>
                </div>

                <div className="project-card glass-card rounded-2xl overflow-hidden group lg:col-span-2 xl:col-span-1">
                  <div className="relative">
                    <div className="h-48 bg-gradient-to-br from-yellow-600 to-red-700 flex items-center justify-center"><i className="fas fa-chart-line text-6xl text-white opacity-80"></i></div>
                    <div className="absolute top-4 right-4"><span className="px-3 py-1 bg-yellow-500/90 text-white rounded-full text-sm font-medium"><i className="fas fa-rocket mr-1"></i>Latest</span></div>
                  </div>
                  <div className="p-8">
                    <div className="flex items-center gap-3 mb-4"><div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-red-500 rounded-lg flex items-center justify-center"><i className="fas fa-analytics text-white"></i></div><h3 className="text-2xl font-bold text-white">Analytics Dashboard</h3></div>
                    <p className="text-gray-400 mb-6 leading-relaxed">Real-time analytics platform with machine learning insights, interactive visualizations, and comprehensive reporting capabilities.</p>
                    <div className="flex flex-wrap gap-2 mb-6"><span className="px-3 py-1 bg-blue-500/20 text-blue-300 rounded-full text-sm font-mono">React</span><span className="px-3 py-1 bg-green-500/20 text-green-300 rounded-full text-sm font-mono">Node.js</span><span className="px-3 py-1 bg-purple-500/20 text-purple-300 rounded-full text-sm font-mono">D3.js</span><span className="px-3 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-mono">MongoDB</span></div>
                    <div className="flex items-center justify-between"><a href="#" className="flex items-center gap-2 text-yellow-400 hover:text-yellow-300 transition-colors font-semibold focus-ring"><i className="fab fa-github"></i><span>View Code</span></a><a href="#" className="flex items-center gap-2 text-red-400 hover:text-red-300 transition-colors font-semibold focus-ring"><i className="fas fa-external-link-alt"></i><span>Live Demo</span></a></div>
                  </div>
                </div>
              </div>
              <div className="text-center mt-16"><a href="#" className="btn-primary group"><i className="fas fa-folder-open"></i><span>View All Projects</span><i className="fas fa-arrow-right group-hover:translate-x-1 transition-transform"></i></a></div>
            </div>
          </section>

          <section id="contact" className="py-32 reveal">
            <div className="max-w-4xl mx-auto">
              <div className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">Let's <span className="text-gradient-primary">Connect</span></h2>
                <div className="w-32 h-1.5 bg-gradient-to-r from-blue-400 to-purple-500 mx-auto rounded-full mb-8"></div>
                <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">Ready to bring your ideas to life? I'm always excited to discuss new projects, creative challenges, or opportunities to collaborate with ambitious teams.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-12">
                <div className="glass-card rounded-2xl p-8">
                  <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><i className="fas fa-paper-plane text-blue-400"></i>Send a Message</h3>
                  <form className="space-y-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Your Name</label>
                      <input type="text" id="name" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email Address</label>
                      <input type="email" id="email" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all" />
                    </div>
                    <div>
                      <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Your Message</label>
                      <textarea id="message" rows="5" className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"></textarea>
                    </div>
                    <button type="submit" className="w-full btn-primary justify-center"><i className="fas fa-paper-plane"></i><span>Send Message</span></button>
                  </form>
                </div>
                <div className="space-y-8">
                  <div className="glass-card rounded-2xl p-8">
                    <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3"><i className="fas fa-address-card text-purple-400"></i>Get in Touch</h3>
                    <div className="space-y-6">
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-lg flex items-center justify-center"><i className="fas fa-envelope text-white"></i></div><div><p className="text-gray-400 text-sm">Email</p><a href="mailto:mohammed@albajawee.com" className="text-white font-semibold hover:text-blue-400 transition-colors">mohammed@albajawee.com</a></div></div>
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-green-400 to-blue-500 rounded-lg flex items-center justify-center"><i className="fas fa-phone text-white"></i></div><div><p className="text-gray-400 text-sm">Phone</p><a href="tel:+447832619948" className="text-white font-semibold hover:text-green-400 transition-colors">+44 7832 619948</a></div></div>
                      <div className="flex items-center gap-4"><div className="w-12 h-12 bg-gradient-to-r from-purple-400 to-pink-500 rounded-lg flex items-center justify-center"><i className="fas fa-map-marker-alt text-white"></i></div><div><p className="text-gray-400 text-sm">Location</p><p className="text-white font-semibold">Available Worldwide</p></div></div>
                    </div>
                  </div>
                  <div className="glass-card rounded-2xl p-8">
                    <h3 className="text-xl font-bold text-white mb-6">Follow Me</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <a href="https://github.com/albajawee" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all group focus-ring"><i className="fab fa-github text-xl text-gray-400 group-hover:text-white"></i><span className="text-gray-400 group-hover:text-white">GitHub</span></a>
                      <a href="https://www.linkedin.com/in/muhammad-bj-773m/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all group focus-ring"><i className="fab fa-linkedin text-xl text-gray-400 group-hover:text-blue-400"></i><span className="text-gray-400 group-hover:text-white">LinkedIn</span></a>
                      <a href="/404.html" className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all group focus-ring"><i className="fab fa-twitter text-xl text-gray-400 group-hover:text-blue-400"></i><span className="text-gray-400 group-hover:text-white">Twitter</span></a>
                      <a href="https://instagram.com/al_bajawee.dev" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 p-4 bg-white/5 rounded-lg hover:bg-white/10 transition-all group focus-ring"><i className="fab fa-instagram text-xl text-gray-400 group-hover:text-pink-400"></i><span className="text-gray-400 group-hover:text-white">Instagram</span></a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 glass mt-20">
          <div className="container mx-auto px-6 py-12">
            <div className="text-center">
              <p className="text-gray-400 mb-4">&copy; 2024 Mohammed Albajawee. All rights reserved.</p>
              <p className="text-sm text-gray-500">Built with passion using modern web technologies</p>
            </div>
          </div>
        </footer>

        
    </>
  );
}
