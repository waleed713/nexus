/* ============================================================
   NEXUS DIGITAL AGENCY — script.js
   Author: Waleed Ahmad
   Description: All interactive JS features — animations,
   slider, counter, scroll effects, navbar, and more.
============================================================ */

/* ============================================================
   1. DOM READY — Wait for full DOM load
============================================================ */
document.addEventListener('DOMContentLoaded', () => {

  /* ============================================================
     2. PAGE LOADER
  ============================================================ */
  const pageLoader = document.getElementById('page-loader');

  /**
   * Hides the page loader after the CSS animation completes.
   * The loader fill animation is ~1.8s, we wait 2s total.
   */
  setTimeout(() => {
    if (pageLoader) {
      pageLoader.classList.add('hidden');
      // Remove from DOM after transition completes
      setTimeout(() => pageLoader.remove(), 700);
    }
  }, 2000);


  /* ============================================================
     3. CUSTOM CURSOR
  ============================================================ */
  const cursor = document.getElementById('cursor');
  const cursorFollower = document.getElementById('cursor-follower');

  /**
   * Updates cursor position on mouse movement.
   * The main cursor follows instantly; the follower has CSS delay.
   */
  document.addEventListener('mousemove', (e) => {
    if (!cursor || !cursorFollower) return;

    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';
    cursorFollower.style.left = e.clientX + 'px';
    cursorFollower.style.top = e.clientY + 'px';
  });

  /**
   * Adds hover class on interactive elements for cursor enlargement effect.
   */
  const hoverTargets = document.querySelectorAll(
    'a, button, .service-card, .case-card, .testi-btn, .dot, .social-icon, .chart-bar'
  );

  hoverTargets.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      cursor?.classList.add('cursor-hover');
      cursorFollower?.classList.add('cursor-hover');
    });
    el.addEventListener('mouseleave', () => {
      cursor?.classList.remove('cursor-hover');
      cursorFollower?.classList.remove('cursor-hover');
    });
  });


  /* ============================================================
     4. NAVBAR — Scroll behavior & mobile toggle
  ============================================================ */
  const navbar = document.getElementById('navbar');
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');

  /**
   * Adds .scrolled class to navbar when user scrolls past 60px.
   * This triggers the glass backdrop style.
   */
  const handleNavbarScroll = () => {
    if (!navbar) return;
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleNavbarScroll, { passive: true });

  /**
   * Mobile hamburger menu toggle.
   * Toggles .active on button and .open on nav links panel.
   */
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('active');
      navLinks.classList.toggle('open');
    });

    // Close mobile menu on nav link click
    navLinks.querySelectorAll('.nav-link').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      });
    });

    // Close mobile menu on outside click
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target)) {
        hamburger.classList.remove('active');
        navLinks.classList.remove('open');
      }
    });
  }


  /* ============================================================
     5. SMOOTH SCROLL — Internal anchor links
  ============================================================ */
  /**
   * Smooth scrolls to section when anchor link is clicked.
   * Offsets by navbar height so content isn't hidden behind fixed bar.
   */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      const target = document.querySelector(anchor.getAttribute('href'));
      if (!target) return;
      e.preventDefault();

      const navbarHeight = navbar ? navbar.offsetHeight : 80;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navbarHeight;

      window.scrollTo({
        top: targetTop,
        behavior: 'smooth',
      });
    });
  });


  /* ============================================================
     6. SCROLL REVEAL — Intersection Observer
  ============================================================ */
  /**
   * Observes elements with .reveal-up, .reveal-left, .reveal-right.
   * Adds .visible class when they enter the viewport, triggering
   * CSS transition animations.
   */
  const revealObserverOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -60px 0px',
  };

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Once revealed, stop observing for performance
        revealObserver.unobserve(entry.target);
      }
    });
  }, revealObserverOptions);

  // Observe all reveal elements
  document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right').forEach((el) => {
    revealObserver.observe(el);
  });


  /* ============================================================
     7. STAT COUNTER ANIMATION
  ============================================================ */
  /**
   * Animates stat numbers from 0 to their target value.
   * Uses requestAnimationFrame for smooth, performant counting.
   *
   * @param {HTMLElement} el - The element to animate
   * @param {number} target - The target number to count to
   * @param {number} duration - Animation duration in ms
   */
  const animateCounter = (el, target, duration = 2000) => {
    let startTime = null;
    const startValue = 0;

    const step = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease out cubic for natural deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * (target - startValue) + startValue);

      el.textContent = current.toLocaleString();

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString();
      }
    };

    requestAnimationFrame(step);
  };

  /**
   * Triggers counter + bar animations when metrics section enters view.
   * Uses a single observer to fire all related animations together.
   */
  const metricsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Animate counters
        document.querySelectorAll('.stat-number[data-target]').forEach((el) => {
          const target = parseInt(el.getAttribute('data-target'), 10);
          animateCounter(el, target, 2200);
        });

        // Animate stat bars
        setTimeout(() => {
          document.querySelectorAll('.stat-bar-fill').forEach((bar) => {
            bar.classList.add('animated');
          });
        }, 200);

        // Animate chart bars
        setTimeout(() => {
          document.querySelectorAll('.chart-bar').forEach((bar) => {
            bar.classList.add('animated');
          });
        }, 400);

        metricsObserver.unobserve(entry.target);
        /* Revenue Chart Animation */
  const revenueChartObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const linePath = document.querySelector('.rc-line-path');
        if (linePath) linePath.classList.add('animated');
        document.querySelectorAll('.rc-area-path').forEach(el => el.classList.add('animated'));
        document.querySelectorAll('.rc-col-bar').forEach((bar, i) => {
          setTimeout(() => bar.classList.add('animated'), 200 + i * 120);
        });
        revenueChartObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });
  const revenueSection = document.getElementById('revenue-chart-section');
  if (revenueSection) revenueChartObserver.observe(revenueSection);
      }
    });
  }, { threshold: 0.3 });

  const metricsSection = document.getElementById('metrics');
  if (metricsSection) metricsObserver.observe(metricsSection);


  /* ============================================================
     8. TIMELINE LINE ANIMATION
  ============================================================ */
  /**
   * Animates the horizontal connecting line in the process section
   * when it becomes visible in the viewport.
   */
  const timelineFill = document.getElementById('timeline-fill');

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting && timelineFill) {
        timelineFill.classList.add('animated');
        timelineObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  const processSection = document.getElementById('process');
  if (processSection) timelineObserver.observe(processSection);


  /* ============================================================
     9. TESTIMONIAL SLIDER
  ============================================================ */
  const track = document.getElementById('testimonial-track');
  const dots = document.querySelectorAll('.testi-dots .dot');
  const prevBtn = document.getElementById('testi-prev');
  const nextBtn = document.getElementById('testi-next');

  let currentSlide = 0;
  let totalSlides = 0;
  let autoplayInterval = null;

  if (track) {
    totalSlides = track.querySelectorAll('.testimonial-slide').length;

    /**
     * Moves the slider to the given slide index.
     * Updates dot indicators and transitions the track via CSS transform.
     *
     * @param {number} index - Target slide index (0-based)
     */
    const goToSlide = (index) => {
      // Clamp index within bounds
      currentSlide = (index + totalSlides) % totalSlides;

      // Move track via CSS transform
      track.style.transform = `translateX(-${currentSlide * 100}%)`;

      // Update dots
      dots.forEach((dot, i) => {
        dot.classList.toggle('active', i === currentSlide);
      });
    };

    /**
     * Advances to the next slide. Wraps around to first slide.
     */
    const nextSlide = () => goToSlide(currentSlide + 1);

    /**
     * Goes back to the previous slide. Wraps around to last slide.
     */
    const prevSlide = () => goToSlide(currentSlide - 1);

    // Bind nav buttons
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);

    // Bind dot clicks
    dots.forEach((dot) => {
      dot.addEventListener('click', () => {
        const index = parseInt(dot.getAttribute('data-index'), 10);
        goToSlide(index);
        resetAutoplay();
      });
    });

    /**
     * Auto-advances the slider every 5 seconds.
     */
    const startAutoplay = () => {
      autoplayInterval = setInterval(nextSlide, 5000);
    };

    /**
     * Resets the autoplay timer (e.g., after manual navigation).
     */
    const resetAutoplay = () => {
      clearInterval(autoplayInterval);
      startAutoplay();
    };

    // Touch/swipe support for mobile
    let touchStartX = 0;
    let touchEndX = 0;

    track.addEventListener('touchstart', (e) => {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    track.addEventListener('touchend', (e) => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchStartX - touchEndX;

      if (Math.abs(diff) > 50) {
        if (diff > 0) {
          nextSlide();
        } else {
          prevSlide();
        }
        resetAutoplay();
      }
    }, { passive: true });

    // Pause autoplay on hover
    const sliderWrapper = document.querySelector('.testimonial-slider-wrapper');
    if (sliderWrapper) {
      sliderWrapper.addEventListener('mouseenter', () => clearInterval(autoplayInterval));
      sliderWrapper.addEventListener('mouseleave', startAutoplay);
    }

    // Init
    goToSlide(0);
    startAutoplay();
  }


  /* ============================================================
     10. CONTACT FORM — UI feedback (no backend)
  ============================================================ */
  const formSubmitBtn = document.getElementById('form-submit');
  const formSuccess = document.getElementById('form-success');
  const formInputs = document.querySelectorAll('.form-input');

  /**
   * Validates that all form fields have content.
   * @returns {boolean} - True if all fields are filled
   */
  const validateForm = () => {
    let valid = true;
    formInputs.forEach((input) => {
      const val = input.value.trim();
      if (!val) {
        input.style.borderColor = 'rgba(255, 77, 77, 0.6)';
        input.style.boxShadow = '0 0 0 3px rgba(255, 77, 77, 0.15)';
        valid = false;
        // Reset border after 2s
        setTimeout(() => {
          input.style.borderColor = '';
          input.style.boxShadow = '';
        }, 2000);
      }
    });
    return valid;
  };

  if (formSubmitBtn) {
    formSubmitBtn.addEventListener('click', () => {
      if (!validateForm()) return;

      // Show loading state
      const btnSpan = formSubmitBtn.querySelector('span');
      if (btnSpan) btnSpan.textContent = 'Sending...';
      formSubmitBtn.style.opacity = '0.7';
      formSubmitBtn.disabled = true;

      // Simulate async send (replace with actual fetch() call for real backend)
      setTimeout(() => {
        // Reset button
        if (btnSpan) btnSpan.textContent = 'Send Message';
        formSubmitBtn.style.opacity = '1';
        formSubmitBtn.disabled = false;

        // Clear form
        formInputs.forEach((input) => {
          input.value = '';
        });

        // Show success message
        if (formSuccess) {
          formSuccess.classList.add('show');
          setTimeout(() => formSuccess.classList.remove('show'), 5000);
        }
      }, 1500);
    });
  }


  /* ============================================================
     11. ACTIVE NAV LINK — Highlight based on scroll position
  ============================================================ */
  /**
   * Highlights the active navigation link based on which section
   * is currently visible in the viewport.
   */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav-link[href^="#"]');

  const updateActiveNavLink = () => {
    let currentSection = '';
    const navbarHeight = navbar ? navbar.offsetHeight : 80;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - navbarHeight - 100;
      const sectionBottom = sectionTop + section.offsetHeight;

      if (window.scrollY >= sectionTop && window.scrollY < sectionBottom) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinkEls.forEach((link) => {
      link.style.color = '';
      const href = link.getAttribute('href').replace('#', '');
      if (href === currentSection) {
        link.style.color = 'var(--text-light)';
      }
    });
  };

  window.addEventListener('scroll', updateActiveNavLink, { passive: true });


  /* ============================================================
     12. PARALLAX — Subtle blob movement on scroll
  ============================================================ */
  /**
   * Creates a subtle parallax effect on the hero blobs.
   * Each blob moves at a different rate relative to scroll position.
   */
  const blobs = document.querySelectorAll('.blob');

  const handleParallax = () => {
    const scrollY = window.scrollY;
    blobs.forEach((blob, i) => {
      const speed = 0.08 + i * 0.04;
      blob.style.transform = `translateY(${scrollY * speed}px)`;
    });
  };

  window.addEventListener('scroll', handleParallax, { passive: true });


  /* ============================================================
     13. NAVBAR LINK HOVER — Magnetic effect (subtle)
  ============================================================ */
  /**
   * Adds a very subtle magnetic pull effect to CTA button on hover.
   */
  const ctaBtn = document.querySelector('.btn-primary');

  if (ctaBtn) {
    ctaBtn.addEventListener('mousemove', (e) => {
      const rect = ctaBtn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      ctaBtn.style.transform = `translate(${x * 0.08}px, ${y * 0.08}px) translateY(-2px)`;
    });

    ctaBtn.addEventListener('mouseleave', () => {
      ctaBtn.style.transform = '';
    });
  }


  /* ============================================================
     14. SERVICE CARD — Tilt effect on hover
  ============================================================ */
  /**
   * Applies a subtle 3D tilt effect to service cards on mouse move.
   * Resets to flat on mouse leave.
   */
  document.querySelectorAll('.service-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
      const y = ((e.clientY - rect.top) / rect.height - 0.5) * -10;
      card.style.transform = `translateY(-10px) rotateX(${y}deg) rotateY(${x}deg)`;
      card.style.transition = 'transform 0.1s ease';
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.transition = 'var(--transition-base)';
    });
  });


  /* ============================================================
     15. FLOATING CARDS — Mouse parallax in hero
  ============================================================ */
  /**
   * Makes the floating cards in the hero section subtly
   * react to mouse cursor position for a depth effect.
   */
  const heroSection = document.getElementById('hero');
  const floatCards = document.querySelectorAll('.float-card');

  if (heroSection && floatCards.length) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const mouseX = e.clientX - rect.left - centerX;
      const mouseY = e.clientY - rect.top - centerY;

      floatCards.forEach((card, i) => {
        const depth = 0.015 + i * 0.008;
        const moveX = mouseX * depth;
        const moveY = mouseY * depth;
        // We use CSS custom properties to preserve the float animation
        card.style.marginLeft = `${moveX}px`;
        card.style.marginTop = `${moveY}px`;
      });
    });

    heroSection.addEventListener('mouseleave', () => {
      floatCards.forEach((card) => {
        card.style.marginLeft = '';
        card.style.marginTop = '';
      });
    });
  }


  /* ============================================================
     16. CASE STUDY CARDS — Image zoom on hover
  ============================================================ */
  /**
   * The CSS already handles zoom via transform: scale on .case-image,
   * but we add a smooth overlay text that fades in.
   * (CSS handles this entirely via .case-card:hover .case-overlay)
   */


  /* ============================================================
     17. SCROLL PROGRESS INDICATOR (optional enhancement)
  ============================================================ */
  /**
   * Creates and updates a thin progress bar at the very top of the page
   * showing how far the user has scrolled.
   */
  const progressBar = document.createElement('div');
  progressBar.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #ff4d4d, #ff8c42, #7a5cff);
    z-index: 10001;
    width: 0%;
    transition: width 0.1s linear;
    pointer-events: none;
  `;
  document.body.appendChild(progressBar);

  const updateProgressBar = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = Math.min((scrollTop / docHeight) * 100, 100);
    progressBar.style.width = pct + '%';
  };

  window.addEventListener('scroll', updateProgressBar, { passive: true });


  /* ============================================================
     18. INITIALIZE — Trigger once on load
  ============================================================ */
  // Run once on load for proper initial state
  handleNavbarScroll();
  updateActiveNavLink();
  /* ── THEME TOGGLE ── */
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('nexus-theme');
if (savedTheme === 'light') document.body.classList.add('light-mode');

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('nexus-theme', isLight ? 'light' : 'dark');
  });
}

}); // END DOMContentLoaded
