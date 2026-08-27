import './style.css'

const HERO_IMG = 'https://images.pexels.com/photos/7387470/pexels-photo-7387470.jpeg?auto=compress&cs=tinysrgb&w=1920'
const INTERIOR_IMG = 'https://images.pexels.com/photos/9691975/pexels-photo-9691975.jpeg?auto=compress&cs=tinysrgb&w=1920'
const DASHBOARD_IMG = 'https://images.pexels.com/photos/37224323/pexels-photo-37224323.jpeg?auto=compress&cs=tinysrgb&w=1920'
const AUTONOMOUS_IMG = 'https://images.pexels.com/photos/35076289/pexels-photo-35076289.jpeg?auto=compress&cs=tinysrgb&w=1920'
const SENSOR_IMG = 'https://images.pexels.com/photos/35076211/pexels-photo-35076211.jpeg?auto=compress&cs=tinysrgb&w=1920'
const NIGHT_DRIVE_IMG = 'https://images.pexels.com/photos/32560104/pexels-photo-32560104.jpeg?auto=compress&cs=tinysrgb&w=1920'
const CONVERTIBLE_IMG = 'https://images.pexels.com/photos/1030766/pexels-photo-1030766.jpeg?auto=compress&cs=tinysrgb&w=1920'
const SHOWROOM_IMG = 'https://images.pexels.com/photos/2127039/pexels-photo-2127039.jpeg?auto=compress&cs=tinysrgb&w=1920'

document.querySelector('#app').innerHTML = `
  <div id="bmw-ai-app">
    <!-- Progress Bar -->
    <div class="scroll-progress" id="scrollProgress"></div>

    <!-- Navigation -->
    <nav class="navbar navbar-expand-lg fixed-top bmw-nav" id="mainNav">
      <div class="container-fluid px-3 px-lg-5">
        <a class="navbar-brand d-flex align-items-center gap-2" href="#hero">
          <span class="bmw-logo">BMW</span>
          <span class="brand-ai">AI</span>
        </a>
        <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navContent" aria-controls="navContent" aria-expanded="false" aria-label="Toggle navigation">
          <span class="toggler-line"></span>
          <span class="toggler-line"></span>
          <span class="toggler-line"></span>
        </button>
        <div class="collapse navbar-collapse" id="navContent">
          <ul class="navbar-nav mx-auto mb-2 mb-lg-0">
            <li class="nav-item"><a class="nav-link bmw-nav-link" href="#features">Features</a></li>
            <li class="nav-item"><a class="nav-link bmw-nav-link" href="#technology">Technology</a></li>
            <li class="nav-item"><a class="nav-link bmw-nav-link" href="#performance">Performance</a></li>
            <li class="nav-item"><a class="nav-link bmw-nav-link" href="#experience">Experience</a></li>
            <li class="nav-item"><a class="nav-link bmw-nav-link" href="#specs">Specs</a></li>
          </ul>
          <div class="d-flex align-items-center gap-3 nav-actions">
            <button class="theme-toggle" id="themeToggle" aria-label="Toggle theme">
              <i class="bi bi-moon-fill"></i>
            </button>
            <a href="#cta" class="btn-bmw-primary">Get Early Access</a>
          </div>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <section id="hero" class="hero-section">
      <div class="hero-bg" style="background-image: url('${HERO_IMG}')"></div>
      <div class="hero-overlay"></div>
      <div class="hero-grid-overlay"></div>
      <div class="container hero-content">
        <div class="row align-items-center min-vh-100">
          <div class="col-lg-7">
            <div class="hero-badge reveal" data-reveal>
              <span class="badge-dot"></span>
              <span>Introducing BMW AI Generation</span>
            </div>
            <h1 class="hero-title reveal" data-reveal data-delay="100">
              The Future<br>
              <span class="hero-title-accent">Is Intelligent.</span>
            </h1>
            <p class="hero-subtitle reveal" data-reveal data-delay="200">
              Experience driving reimagined. BMW AI merges autonomous technology,
              predictive intelligence, and pure driving pleasure into one
              breathtaking machine.
            </p>
            <div class="hero-actions reveal" data-reveal data-delay="300">
              <a href="#cta" class="btn-bmw-primary btn-lg">
                <span>Discover AI</span>
                <i class="bi bi-arrow-right"></i>
              </a>
              <button class="btn-bmw-ghost btn-lg" id="watchReel">
                <i class="bi bi-play-circle"></i>
                <span>Watch Film</span>
              </button>
            </div>
            <div class="hero-stats reveal" data-reveal data-delay="400">
              <div class="stat-item">
                <div class="stat-value" data-count="100">0</div>
                <div class="stat-unit">%</div>
                <div class="stat-label">Autonomous</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-value" data-count="2.5">0</div>
                <div class="stat-unit">s</div>
                <div class="stat-label">0–100 km/h</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-value" data-count="800">0</div>
                <div class="stat-unit">km</div>
                <div class="stat-label">Range</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div class="hero-scroll-indicator">
        <span>Scroll</span>
        <div class="scroll-line"></div>
      </div>
    </section>

    <!-- Features Section -->
    <section id="features" class="section section-features">
      <div class="container">
        <div class="section-header text-center reveal" data-reveal>
          <span class="section-eyebrow">Capabilities</span>
          <h2 class="section-title">Intelligence in Every Detail</h2>
          <p class="section-subtitle">BMW AI doesn't just drive — it thinks, learns, and adapts to you.</p>
        </div>
        <div class="row g-4 mt-3">
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="0">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-cpu-fill"></i>
              </div>
              <h3 class="feature-title">Neural Drive Core</h3>
              <p class="feature-text">
                A dedicated AI processor analyzes 230 million data points per second,
                making driving decisions faster than human thought.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="100">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-eye-fill"></i>
              </div>
              <h3 class="feature-title">360° Perception</h3>
              <p class="feature-text">
                14 cameras, 12 ultrasonic sensors, and 5 LiDAR units create a
                live 3D model of the world around you — in any condition.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="200">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-shield-check-fill"></i>
              </div>
              <h3 class="feature-title">Predictive Safety</h3>
              <p class="feature-text">
                AI anticipates hazards 3 seconds before they happen, preemptively
                adjusting speed, braking, and steering to keep you safe.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="0">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-person-badge-fill"></i>
              </div>
              <h3 class="feature-title">Adaptive Profile</h3>
              <p class="feature-text">
                The AI learns your driving style, preferred routes, and cabin
                settings — then personalizes every journey automatically.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="100">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-globe2"></i>
              </div>
              <h3 class="feature-title">Cloud Intelligence</h3>
              <p class="feature-text">
                Every BMW AI vehicle shares road insights with the fleet in
                real time — the more you drive, the smarter all cars become.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
          <div class="col-md-6 col-lg-4 reveal" data-reveal data-delay="200">
            <div class="feature-card">
              <div class="feature-icon-wrap">
                <i class="bi bi-lightning-charge-fill"></i>
              </div>
              <h3 class="feature-title">Instant Charging</h3>
              <p class="feature-text">
                350 kW ultra-fast charging delivers 400 km of range in just
                10 minutes. The AI optimizes battery health on every charge.
              </p>
              <div class="feature-glow"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Technology Section -->
    <section id="technology" class="section section-technology">
      <div class="container-fluid px-0">
        <div class="row g-0 align-items-center">
          <div class="col-lg-6 tech-image-col">
            <div class="tech-image-wrap reveal" data-reveal>
              <img src="${SENSOR_IMG}" alt="Autonomous vehicle sensors" class="tech-image" loading="lazy" />
              <div class="tech-image-overlay">
                <div class="tech-pulse"></div>
                <div class="tech-scan-line"></div>
              </div>
            </div>
          </div>
          <div class="col-lg-6 tech-content-col">
            <div class="tech-content px-4 px-lg-5">
              <span class="section-eyebrow reveal" data-reveal>Technology</span>
              <h2 class="section-title reveal" data-reveal data-delay="100">
                Sensors That See<br>Beyond Human Vision
              </h2>
              <p class="section-subtitle reveal" data-reveal data-delay="200">
                BMW AI's sensor fusion architecture combines LiDAR, radar, camera,
                and ultrasonic data into a single unified perception model.
              </p>
              <div class="tech-list mt-4">
                <div class="tech-list-item reveal" data-reveal data-delay="0">
                  <i class="bi bi-check-circle-fill"></i>
                  <div>
                    <strong>LiDAR Mapping</strong>
                    <p>Creates a real-time 3D point cloud up to 300 meters.</p>
                  </div>
                </div>
                <div class="tech-list-item reveal" data-reveal data-delay="100">
                  <i class="bi bi-check-circle-fill"></i>
                  <div>
                    <strong>Camera Vision</strong>
                    <p>14 high-resolution cameras with night-vision capability.</p>
                  </div>
                </div>
                <div class="tech-list-item reveal" data-reveal data-delay="200">
                  <i class="bi bi-check-circle-fill"></i>
                  <div>
                    <strong>Rar Detection</strong>
                    <p>Long-range radar tracks objects in all weather conditions.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Performance Section -->
    <section id="performance" class="section section-performance">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6 order-lg-1">
            <span class="section-eyebrow reveal" data-reveal>Performance</span>
            <h2 class="section-title reveal" data-reveal data-delay="100">
              Power Meets<br>Precision
            </h2>
            <p class="section-subtitle reveal" data-reveal data-delay="200">
              Dual-motor all-wheel drive delivers 1,340 horsepower with
              AI-optimized torque vectoring for cornering that defies physics.
            </p>
            <div class="perf-grid mt-4 reveal" data-reveal data-delay="300">
              <div class="perf-card">
                <div class="perf-icon"><i class="bi bi-speedometer2"></i></div>
                <div class="perf-value">340</div>
                <div class="perf-label">km/h Top Speed</div>
              </div>
              <div class="perf-card">
                <div class="perf-icon"><i class="bi bi-megaphone-fill"></i></div>
                <div class="perf-value">1,340</div>
                <div class="perf-label">hp Combined</div>
              </div>
              <div class="perf-card">
                <div class="perf-icon"><i class="bi bi-battery-charging"></i></div>
                <div class="perf-value">120</div>
                <div class="perf-label">kWh Battery</div>
              </div>
              <div class="perf-card">
                <div class="perf-icon"><i class="bi bi-tachometer-fill"></i></div>
                <div class="perf-value">1,100</div>
                <div class="perf-label">Nm Torque</div>
              </div>
            </div>
          </div>
          <div class="col-lg-6 order-lg-2">
            <div class="perf-image-stack reveal" data-reveal>
              <img src="${INTERIOR_IMG}" alt="BMW AI interior" class="perf-image-main" loading="lazy" />
              <img src="${DASHBOARD_IMG}" alt="BMW AI dashboard" class="perf-image-secondary" loading="lazy" />
              <div class="perf-image-badge">
                <div class="badge-pulse"></div>
                <span>AI Active</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Experience Section -->
    <section id="experience" class="section section-experience">
      <div class="experience-bg" style="background-image: url('${NIGHT_DRIVE_IMG}')"></div>
      <div class="experience-overlay"></div>
      <div class="container position-relative">
        <div class="row">
          <div class="col-lg-8 mx-auto text-center">
            <span class="section-eyebrow text-light reveal" data-reveal>The Experience</span>
            <h2 class="section-title text-light reveal" data-reveal data-delay="100">
              A Cabin That Understands You
            </h2>
            <p class="section-subtitle text-light-soft reveal" data-reveal data-delay="200">
              Step inside a sanctuary of intelligence. Voice-activated controls,
              biometric comfort, and an AI assistant that anticipates your needs
              before you speak.
            </p>
          </div>
        </div>
        <div class="row g-4 mt-2">
          <div class="col-md-6 col-lg-3 reveal" data-reveal data-delay="0">
            <div class="exp-card">
              <i class="bi bi-mic-fill exp-icon"></i>
              <h4>Voice Intelligence</h4>
              <p>Natural language commands in 42 languages with context awareness.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3 reveal" data-reveal data-delay="100">
            <div class="exp-card">
              <i class="bi bi-thermometer-half exp-icon"></i>
              <h4>Biometric Climate</h4>
              <p>Detects body temperature and mood to adjust the cabin automatically.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3 reveal" data-reveal data-delay="200">
            <div class="exp-card">
              <i class="bi bi-music-note-beamed exp-icon"></i>
              <h4>Spatial Audio</h4>
              <p>36-speaker 3D sound system that adapts to your music in real time.</p>
            </div>
          </div>
          <div class="col-md-6 col-lg-3 reveal" data-reveal data-delay="300">
            <div class="exp-card">
              <i class="bi bi-emoji-smile-fill exp-icon"></i>
              <h4>Mood Lighting</h4>
              <p>Ambient lighting shifts with your mood, music, and driving mode.</p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Specs Section -->
    <section id="specs" class="section section-specs">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-5">
            <div class="specs-image-wrap reveal" data-reveal>
              <img src="${SHOWROOM_IMG}" alt="BMW AI vehicle" class="specs-image" loading="lazy" />
            </div>
          </div>
          <div class="col-lg-7">
            <span class="section-eyebrow reveal" data-reveal>Specifications</span>
            <h2 class="section-title reveal" data-reveal data-delay="100">By the Numbers</h2>
            <div class="specs-table mt-4 reveal" data-reveal data-delay="200">
              <div class="spec-row">
                <span class="spec-label">Powertrain</span>
                <span class="spec-value">Dual Motor AWD</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Total Power</span>
                <span class="spec-value">1,340 hp</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">0–100 km/h</span>
                <span class="spec-value">2.5 seconds</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Top Speed</span>
                <span class="spec-value">340 km/h</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Battery Capacity</span>
                <span class="spec-value">120 kWh</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">WLTP Range</span>
                <span class="spec-value">800 km</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Charging</span>
                <span class="spec-value">350 kW DC Fast</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">AI Processor</span>
                <span class="spec-value">Neural Drive X2</span>
              </div>
              <div class="spec-row">
                <span class="spec-label">Sensors</span>
                <span class="spec-value">31 Total Units</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Autonomous Showcase -->
    <section class="section section-autonomous">
      <div class="container">
        <div class="row align-items-center g-5">
          <div class="col-lg-6">
            <div class="autonomous-visual reveal" data-reveal>
              <img src="${AUTONOMOUS_IMG}" alt="Autonomous driving" class="autonomous-image" loading="lazy" />
              <div class="autonomous-hud">
                <div class="hud-corner hud-tl"></div>
                <div class="hud-corner hud-tr"></div>
                <div class="hud-corner hud-bl"></div>
                <div class="hud-corner hud-br"></div>
                <div class="hud-center">
                  <div class="hud-ring"></div>
                  <div class="hud-ring hud-ring-2"></div>
                  <div class="hud-text">AUTO MODE</div>
                </div>
              </div>
            </div>
          </div>
          <div class="col-lg-6">
            <span class="section-eyebrow reveal" data-reveal>Autonomous</span>
            <h2 class="section-title reveal" data-reveal data-delay="100">
              Level 5 Autonomy.<br>Zero Compromise.
            </h2>
            <p class="section-subtitle reveal" data-reveal data-delay="200">
              Full self-driving capability in every condition. Steer, brake,
              accelerate, and navigate — all handled by AI when you choose
              to let go.
            </p>
            <div class="autonomous-steps mt-4">
              <div class="step-item reveal" data-reveal data-delay="0">
                <div class="step-number">01</div>
                <div class="step-content">
                  <h5>Engage Auto Mode</h5>
                  <p>Tap the steering wheel icon or say "BMW, take over."</p>
                </div>
              </div>
              <div class="step-item reveal" data-reveal data-delay="100">
                <div class="step-number">02</div>
                <div class="step-content">
                  <h5>AI Takes Control</h5>
                  <p>Sensors map the environment and plan the optimal path.</p>
                </div>
              </div>
              <div class="step-item reveal" data-reveal data-delay="200">
                <div class="step-number">03</div>
                <div class="step-content">
                  <h5>You Relax</h5>
                  <p>Enjoy the cabin. Re-engage anytime by touching the wheel.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- CTA Section -->
    <section id="cta" class="section section-cta">
      <div class="cta-bg" style="background-image: url('${CONVERTIBLE_IMG}')"></div>
      <div class="cta-overlay"></div>
      <div class="container position-relative">
        <div class="row">
          <div class="col-lg-8 mx-auto text-center">
            <div class="cta-content reveal" data-reveal>
              <span class="section-eyebrow text-light">Early Access</span>
              <h2 class="section-title text-light">Be Among the First to Drive AI</h2>
              <p class="section-subtitle text-light-soft">
                Reserve your BMW AI today. Limited to 1,000 units worldwide.
                Early access members receive priority delivery and exclusive
                preview events.
              </p>
              <form class="cta-form mt-4" id="ctaForm">
                <div class="cta-input-group">
                  <input type="email" class="cta-input" placeholder="Enter your email" required id="ctaEmail" />
                  <button type="submit" class="btn-bmw-primary btn-lg">
                    <span>Reserve Now</span>
                    <i class="bi bi-arrow-right"></i>
                  </button>
                </div>
                <p class="cta-form-msg" id="ctaFormMsg"></p>
              </form>
              <div class="cta-trust">
                <div class="trust-item">
                  <i class="bi bi-shield-check"></i>
                  <span>Refundable Deposit</span>
                </div>
                <div class="trust-item">
                  <i class="bi bi-truck"></i>
                  <span>Free Home Delivery</span>
                </div>
                <div class="trust-item">
                  <i class="bi bi-patch-check"></i>
                  <span>7-Year AI Updates</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Footer -->
    <footer class="bmw-footer">
      <div class="container">
        <div class="row g-4">
          <div class="col-lg-4">
            <div class="footer-brand">
              <span class="bmw-logo">BMW</span>
              <span class="brand-ai">AI</span>
            </div>
            <p class="footer-tagline">
              The Future of Intelligent Driving. Engineered in Munich,
              driven by AI, inspired by you.
            </p>
            <div class="footer-social">
              <a href="#" aria-label="Twitter"><i class="bi bi-twitter-x"></i></a>
              <a href="#" aria-label="Instagram"><i class="bi bi-instagram"></i></a>
              <a href="#" aria-label="YouTube"><i class="bi bi-youtube"></i></a>
              <a href="#" aria-label="LinkedIn"><i class="bi bi-linkedin"></i></a>
            </div>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="footer-heading">Vehicles</h6>
            <ul class="footer-links">
              <li><a href="#">BMW AI iX</a></li>
              <li><a href="#">BMW AI i7</a></li>
              <li><a href="#">BMW AI M5</a></li>
              <li><a href="#">BMW AI Z4</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="footer-heading">Technology</h6>
            <ul class="footer-links">
              <li><a href="#">Neural Drive</a></li>
              <li><a href="#">Autonomous</a></li>
              <li><a href="#">Cloud Fleet</a></li>
              <li><a href="#">Charging</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="footer-heading">Company</h6>
            <ul class="footer-links">
              <li><a href="#">About</a></li>
              <li><a href="#">Careers</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Sustainability</a></li>
            </ul>
          </div>
          <div class="col-6 col-lg-2">
            <h6 class="footer-heading">Support</h6>
            <ul class="footer-links">
              <li><a href="#">Contact</a></li>
              <li><a href="#">Manuals</a></li>
              <li><a href="#">Service</a></li>
              <li><a href="#">Warranty</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2026 BMW AI. All rights reserved. Sheer Driving Pleasure.</p>
          <div class="footer-legal">
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
            <a href="#">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  </div>
`

// --- Scroll Progress Bar ---
const scrollProgress = document.getElementById('scrollProgress')
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY
  const docHeight = document.documentElement.scrollHeight - window.innerHeight
  const progress = (scrollTop / docHeight) * 100
  scrollProgress.style.width = progress + '%'
})

// --- Navbar scroll effect ---
const mainNav = document.getElementById('mainNav')
window.addEventListener('scroll', () => {
  if (window.scrollY > 60) {
    mainNav.classList.add('nav-scrolled')
  } else {
    mainNav.classList.remove('nav-scrolled')
  }
})

// --- Reveal on scroll ---
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const delay = entry.target.dataset.delay || 0
        setTimeout(() => entry.target.classList.add('revealed'), delay)
        revealObserver.unobserve(entry.target)
      }
    })
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
)
document.querySelectorAll('[data-reveal]').forEach((el) => revealObserver.observe(el))

// --- Animated counters ---
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target
        const target = parseFloat(el.dataset.count)
        const isDecimal = target % 1 !== 0
        let current = 0
        const duration = 1800
        const startTime = performance.now()
        const animate = (now) => {
          const elapsed = now - startTime
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          current = target * eased
          el.textContent = isDecimal ? current.toFixed(1) : Math.floor(current)
          if (progress < 1) requestAnimationFrame(animate)
          else el.textContent = isDecimal ? target.toFixed(1) : target
        }
        requestAnimationFrame(animate)
        counterObserver.unobserve(el)
      }
    })
  },
  { threshold: 0.5 }
)
document.querySelectorAll('[data-count]').forEach((el) => counterObserver.observe(el))

// --- Theme toggle ---
const themeToggle = document.getElementById('themeToggle')
const themeIcon = themeToggle.querySelector('i')
let isDark = true
themeToggle.addEventListener('click', () => {
  isDark = !isDark
  document.body.classList.toggle('theme-light', !isDark)
  themeIcon.className = isDark ? 'bi bi-moon-fill' : 'bi bi-sun-fill'
})

// --- Smooth scroll for nav links ---
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', (e) => {
    const target = document.querySelector(anchor.getAttribute('href'))
    if (target) {
      e.preventDefault()
      target.scrollIntoView({ behavior: 'smooth', block: 'start' })
      const navCollapse = document.querySelector('.navbar-collapse')
      if (navCollapse.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(navCollapse)
        if (bsCollapse) bsCollapse.hide()
      }
    }
  })
})

// --- Watch reel button ---
document.getElementById('watchReel').addEventListener('click', () => {
  const hero = document.querySelector('.hero-section')
  hero.scrollIntoView({ behavior: 'smooth' })
})

// --- CTA form ---
const ctaForm = document.getElementById('ctaForm')
const ctaFormMsg = document.getElementById('ctaFormMsg')
ctaForm.addEventListener('submit', (e) => {
  e.preventDefault()
  const email = document.getElementById('ctaEmail').value
  if (email && email.includes('@')) {
    ctaFormMsg.textContent = "Thank you! You're on the early access list. We'll be in touch soon."
    ctaFormMsg.className = 'cta-form-msg success'
    document.getElementById('ctaEmail').value = ''
  } else {
    ctaFormMsg.textContent = 'Please enter a valid email address.'
    ctaFormMsg.className = 'cta-form-msg error'
  }
})
