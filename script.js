/* ==========================================================================
   FocusFox Landing Page JavaScript
   Interactive logic, animations, and phone mockup controls
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================
     1. NAVBAR SCROLL EFFECT
     ========================================== */
  const navbarWrapper = document.querySelector('.navbar-wrapper');
  
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbarWrapper.classList.add('scrolled');
    } else {
      navbarWrapper.classList.remove('scrolled');
    }
  });


  /* ==========================================
     2. MOBILE DRAWER MENU
     ========================================== */
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerLinks = document.querySelectorAll('.drawer-link');
  const drawerContactBtn = document.getElementById('drawerContactBtn');

  function openDrawer() {
    mobileDrawer.classList.add('open');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer.classList.remove('open');
    document.body.style.overflow = '';
  }

  if (mobileMenuBtn) mobileMenuBtn.addEventListener('click', openDrawer);
  if (closeDrawerBtn) closeDrawerBtn.addEventListener('click', closeDrawer);
  
  drawerLinks.forEach(link => {
    link.addEventListener('click', closeDrawer);
  });

  if (drawerContactBtn) {
    drawerContactBtn.addEventListener('click', () => {
      closeDrawer();
      openContactModal();
    });
  }


  /* ==========================================
     3. FADE-UP SCROLL ANIMATION (IntersectionObserver)
     ========================================== */
  const fadeUpElements = document.querySelectorAll('.fade-up');

  const observerOptions = {
    root: null,
    rootMargin: '0px 0px -50px 0px',
    threshold: 0.1
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, observerOptions);

  fadeUpElements.forEach(el => observer.observe(el));


  /* ==========================================
     4. MOBILE EXPERIENCE (PHONE CAROUSEL / FAN CONTROLS)
     ========================================== */
  const phones = Array.from(document.querySelectorAll('.phone-mockup'));
  const phonePrevBtn = document.getElementById('phonePrevBtn');
  const phoneNextBtn = document.getElementById('phoneNextBtn');

  let activePhoneIndex = 2; // Center phone (Prep Zone)

  function updatePhonePositions() {
    phones.forEach((phone, idx) => {
      phone.classList.remove('active', 'phone-1', 'phone-2', 'phone-3', 'phone-4', 'phone-5');

      // Calculate relative position to active index
      const total = phones.length;
      let offset = idx - activePhoneIndex;

      // Handle wrapping
      if (offset < -2) offset += total;
      if (offset > 2) offset -= total;

      if (offset === 0) {
        phone.classList.add('phone-3', 'active');
      } else if (offset === -1) {
        phone.classList.add('phone-2');
      } else if (offset === -2) {
        phone.classList.add('phone-1');
      } else if (offset === 1) {
        phone.classList.add('phone-4');
      } else if (offset === 2) {
        phone.classList.add('phone-5');
      }
    });
  }

  function nextPhone() {
    activePhoneIndex = (activePhoneIndex + 1) % phones.length;
    updatePhonePositions();
  }

  function prevPhone() {
    activePhoneIndex = (activePhoneIndex - 1 + phones.length) % phones.length;
    updatePhonePositions();
  }

  if (phoneNextBtn) phoneNextBtn.addEventListener('click', nextPhone);
  if (phonePrevBtn) phonePrevBtn.addEventListener('click', prevPhone);

  phones.forEach((phone, i) => {
    phone.addEventListener('click', () => {
      activePhoneIndex = i;
      updatePhonePositions();
    });
  });


  /* ==========================================
     5. MODAL SYSTEM (CONTACT & DEMO VIDEO)
     ========================================== */
  const contactModal = document.getElementById('contactModal');
  const demoModal = document.getElementById('demoModal');
  
  const contactBtn = document.getElementById('contactBtn');
  const closeContactModal = document.getElementById('closeContactModal');
  
  const heroWatchDemo = document.getElementById('heroWatchDemo');
  const closeDemoModal = document.getElementById('closeDemoModal');

  const heroGetStarted = document.getElementById('heroGetStarted');
  const ctaChooseFree = document.getElementById('ctaChooseFree');
  const ctaExploreEnterprise = document.getElementById('ctaExploreEnterprise');
  const securityLearnMore = document.getElementById('securityLearnMore');

  function openContactModal() {
    contactModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeContactModalFunc() {
    contactModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  function openDemoModal() {
    demoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDemoModalFunc() {
    demoModal.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (contactBtn) contactBtn.addEventListener('click', openContactModal);
  if (closeContactModal) closeContactModal.addEventListener('click', closeContactModalFunc);
  
  if (heroWatchDemo) heroWatchDemo.addEventListener('click', openDemoModal);
  if (closeDemoModal) closeDemoModal.addEventListener('click', closeDemoModalFunc);

  if (heroGetStarted) heroGetStarted.addEventListener('click', openContactModal);
  if (ctaChooseFree) ctaChooseFree.addEventListener('click', openContactModal);
  if (ctaExploreEnterprise) ctaExploreEnterprise.addEventListener('click', openContactModal);
  
  if (securityLearnMore) {
    securityLearnMore.addEventListener('click', (e) => {
      e.preventDefault();
      openContactModal();
    });
  }

  // Close modals on overlay click
  window.addEventListener('click', (e) => {
    if (e.target === contactModal) closeContactModalFunc();
    if (e.target === demoModal) closeDemoModalFunc();
  });

  // Contact Form Submission
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerText;

      submitBtn.innerText = "Sending Message...";
      submitBtn.disabled = true;

      setTimeout(() => {
        submitBtn.innerText = "Message Sent! ✓";
        submitBtn.style.backgroundColor = "#22C55E";

        setTimeout(() => {
          closeContactModalFunc();
          contactForm.reset();
          submitBtn.innerText = originalText;
          submitBtn.style.backgroundColor = "";
          submitBtn.disabled = false;
        }, 1500);
      }, 1000);
    });
  }


  /* ==========================================
     6. INTERACTIVE ANALYTICS BAR CHART
     ========================================== */
  const barCols = document.querySelectorAll('.bar-col');
  barCols.forEach(col => {
    col.addEventListener('mouseenter', () => {
      barCols.forEach(c => c.classList.remove('active'));
      col.classList.add('active');
    });
  });

});
