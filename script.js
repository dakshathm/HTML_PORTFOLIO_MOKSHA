// Portfolio JavaScript with fixed responsive behavior

class Portfolio {
  constructor() {
      this.init();
  }

  init() {
      this.setupEventListeners();
      this.setupTheme();
      this.setupLoadingScreen();
      this.setupSmoothScrolling();
      this.setupBackToTop();
  }

  setupEventListeners() {
      // Theme toggle
      const themeToggle = document.getElementById('theme-toggle');
      if (themeToggle) {
          themeToggle.addEventListener('change', (e) => {
              this.toggleTheme(e.target.checked);
          });
      }

      // Navigation click handlers
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', (e) => {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                  target.scrollIntoView({
                      behavior: 'smooth',
                      block: 'start'
                  });
              }
          });
      });

      // Window resize handler
      window.addEventListener('resize', () => {
          this.handleResize();
      });

      // Scroll handler
      window.addEventListener('scroll', () => {
          this.handleScroll();
      });
  }

  setupTheme() {
      const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
      const themeToggle = document.getElementById('theme-toggle');
      
      if (savedTheme === 'dark') {
          document.documentElement.setAttribute('data-theme', 'dark');
          if (themeToggle) themeToggle.checked = true;
      } else {
          document.documentElement.setAttribute('data-theme', 'light');
          if (themeToggle) themeToggle.checked = false;
      }
  }

  toggleTheme(isDark) {
      if (isDark) {
          document.documentElement.setAttribute('data-theme', 'dark');
          localStorage.setItem('portfolio-theme', 'dark');
      } else {
          document.documentElement.setAttribute('data-theme', 'light');
          localStorage.setItem('portfolio-theme', 'light');
      }
  }

  setupLoadingScreen() {
      window.addEventListener('load', () => {
          const loadingScreen = document.getElementById('loading-screen');
          if (loadingScreen) {
              setTimeout(() => {
                  loadingScreen.style.opacity = '0';
                  setTimeout(() => {
                      loadingScreen.style.display = 'none';
                  }, 500);
              }, 1000);
          }
      });
  }

  setupSmoothScrolling() {
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
          anchor.addEventListener('click', function (e) {
              e.preventDefault();
              const target = document.querySelector(this.getAttribute('href'));
              if (target) {
                  const offsetTop = target.getBoundingClientRect().top + window.pageYOffset;
                  window.scrollTo({
                      top: offsetTop - 80, // Account for fixed header
                      behavior: 'smooth'
                  });
              }
          });
      });
  }

  setupBackToTop() {
      const backToTopBtn = document.getElementById('back-to-top');
      if (backToTopBtn) {
          backToTopBtn.addEventListener('click', () => {
              window.scrollTo({
                  top: 0,
                  behavior: 'smooth'
              });
          });
      }
  }

  handleResize() {
      // Close mobile menu on resize
      const menu = document.querySelector('.menu-links');
      const icon = document.querySelector('.hamburger-icon');
      if (window.innerWidth > 1024) {
          menu.classList.remove('open');
          icon.classList.remove('open');
      }
  }

  handleScroll() {
      // Back to top button visibility
      const backToTopBtn = document.getElementById('back-to-top');
      if (backToTopBtn) {
          if (window.pageYOffset > 300) {
              backToTopBtn.classList.add('visible');
          } else {
              backToTopBtn.classList.remove('visible');
          }
      }

      // Sticky navigation background
      const nav = document.querySelector('nav');
      if (nav) {
          if (window.pageYOffset > 100) {
              nav.style.background = 'rgba(255, 255, 255, 0.95)';
              if (document.documentElement.getAttribute('data-theme') === 'dark') {
                  nav.style.background = 'rgba(17, 24, 39, 0.95)';
              }
              nav.style.backdropFilter = 'blur(10px)';
          } else {
              nav.style.background = 'transparent';
              nav.style.backdropFilter = 'none';
          }
      }
  }
}

// Initialize portfolio
document.addEventListener('DOMContentLoaded', () => {
  new Portfolio();
});

// Hamburger menu functionality
function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}

// Add CSS for any missing styles
const additionalStyles = `
  .section__pic-container .about-pic {
      width: 100%;
      height: 100%;
      border-radius: 2rem;
      object-fit: cover;
  }
  
  .color-container {
      background: var(--card-background);
      border: 1px solid var(--border-color);
      border-radius: 1rem;
      padding: 1.5rem;
      transition: all 0.3s ease;
  }
  
  .color-container:hover {
      transform: translateY(-5px);
      box-shadow: var(--shadow-lg);
  }
  
  @media (max-width: 768px) {
      .section-container {
          padding: 0 1rem;
      }
      
      .about-containers {
          flex-direction: column;
      }
      
      .details-container {
          width: 100%;
          max-width: none;
      }
  }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = additionalStyles;
document.head.appendChild(styleSheet);