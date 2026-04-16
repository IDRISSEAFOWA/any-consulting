import { I18nService } from './i18n';

export class UIService {
  private i18nService: I18nService;

  constructor(i18nService: I18nService) {
    this.i18nService = i18nService;
  }

  setupMobileMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
      });

      // Close menu when clicking on a link
      const navLinks = document.querySelectorAll('.nav-link');
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          hamburger.classList.remove('active');
          navMenu.classList.remove('active');
        });
      });
    }
  }

  setupScrollEffects() {
    const header = document.querySelector('.header') as HTMLElement;

    window.addEventListener('scroll', () => {
      const currentScroll = window.pageYOffset;

      if (header) {
        if (currentScroll > 100) {
          header.style.background = 'rgba(255, 255, 255, 0.98)';
          header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
          header.style.background = 'rgba(255, 255, 255, 0.95)';
          header.style.boxShadow = 'none';
        }
      }
    });
  }

  setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('a[href^="#"]');
    
    navLinks.forEach(link => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        
        if (targetId && targetId !== '#') {
          const targetElement = document.querySelector(targetId);
          
          if (targetElement) {
            const offsetTop = (targetElement as HTMLElement).offsetTop - 80;
            window.scrollTo({
              top: offsetTop,
              behavior: 'smooth'
            });
          }
        }
      });
    });

    // Button actions
    const heroButtons = document.querySelectorAll('.hero-actions button');
    heroButtons.forEach(button => {
      button.addEventListener('click', () => {
        const buttonText = button.textContent || '';
        if (buttonText.includes('AnyBank') || buttonText.includes('Discover')) {
          const anybankSection = document.querySelector('#anybank');
          if (anybankSection) {
            anybankSection.scrollIntoView({ behavior: 'smooth' });
          }
        } else if (buttonText.includes('démo') || buttonText.includes('Demo')) {
          const contactSection = document.querySelector('#contact');
          if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
          }
        }
      });
    });
  }

  setupFormHandling() {
    const form = document.getElementById('contactForm') as HTMLFormElement;
    const formMessage = document.getElementById('formMessage');

    if (form && formMessage) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Simulate form submission
        const formData = new FormData(form);
        const data = Object.fromEntries(formData);
        
        console.log('Form submitted:', data);
        
        // Show success message
        const successMessage = this.i18nService.getTranslation('contact.form.success');
        formMessage.textContent = successMessage || 'Message sent successfully!';
        formMessage.style.display = 'block';
        formMessage.style.color = '#10b981';
        
        // Reset form
        form.reset();
        
        // Hide message after 5 seconds
        setTimeout(() => {
          formMessage.style.display = 'none';
        }, 5000);
      });
    }
  }

  setupAnimationOnScroll() {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
        }
      });
    }, observerOptions);

    // Observe elements for animation
    const animateElements = document.querySelectorAll('.solution-card, .feature, .value');
    animateElements.forEach(element => {
      observer.observe(element);
    });
  }
}
