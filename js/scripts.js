/* ===============================================
   Faty Solutions - Scripts principais
   =============================================== */

(function() {
  'use strict';

  // Configuração
  const CONFIG = {
    smoothScrollDuration: 800,
    themeStorageKey: 'faty-theme',
    observerOptions: {
      threshold: 0.1,
      rootMargin: '0px 0px -100px 0px'
    }
  };

  // ===============================================
  // Utilitários
  // ===============================================

  /**
   * Debounce para otimizar eventos que disparam repetidamente
   */
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }

  /**
   * Detecta se o usuário prefere modo escuro
   */
  function prefersDarkMode() {
    return window.matchMedia && 
           window.matchMedia('(prefers-color-scheme: dark)').matches;
  }

  // ===============================================
  // Scroll suave para âncoras
  // ===============================================

  function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
      link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        
        // Ignora links vazios ou só com #
        if (!href || href === '#') return;
        
        const target = document.querySelector(href);
        if (!target) return;
        
        e.preventDefault();
        
        // Atualiza URL sem scroll
        if (history.pushState) {
          history.pushState(null, null, href);
        } else {
          location.hash = href;
        }
        
        // Scroll suave
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
        
        // Move foco para acessibilidade
        target.focus({ preventScroll: true });
      });
    });
  }

  // ===============================================
  // Animação de entrada dos elementos
  // ===============================================

  function initScrollAnimations() {
    // Verifica se o usuário prefere movimento reduzido
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return;
    }

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
        }
      });
    };

    const observer = new IntersectionObserver(
      observerCallback,
      CONFIG.observerOptions
    );

    // Observa seções e itens de lista
    const elements = document.querySelectorAll('section, .services li, .steps li');
    elements.forEach(el => {
      el.classList.add('fade-in');
      observer.observe(el);
    });
  }

  // ===============================================
  // Manipulação de tema (claro/escuro)
  // ===============================================

  function initThemeToggle() {
    // Carrega tema salvo ou usa preferência do sistema
    const savedTheme = localStorage.getItem(CONFIG.themeStorageKey);
    
    if (savedTheme) {
      document.documentElement.setAttribute('data-theme', savedTheme);
    }

    // Escuta mudanças na preferência do sistema
    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
        if (!localStorage.getItem(CONFIG.themeStorageKey)) {
          document.documentElement.setAttribute(
            'data-theme', 
            e.matches ? 'dark' : 'light'
          );
        }
      });
    }
  }

  // ===============================================
  // Validação de links externos
  // ===============================================

  function initExternalLinks() {
    const externalLinks = document.querySelectorAll('a[target="_blank"]');
    
    externalLinks.forEach(link => {
      // Garante rel="noopener noreferrer" para segurança
      const currentRel = link.getAttribute('rel') || '';
      if (!currentRel.includes('noopener')) {
        link.setAttribute('rel', currentRel + ' noopener');
      }
      if (!currentRel.includes('noreferrer')) {
        link.setAttribute('rel', link.getAttribute('rel') + ' noreferrer');
      }
      
      // Adiciona indicador visual de link externo (acessibilidade)
      if (!link.querySelector('.sr-only')) {
        const srText = document.createElement('span');
        srText.className = 'sr-only';
        srText.textContent = ' (abre em nova aba)';
        link.appendChild(srText);
      }
    });
  }

  // ===============================================
  // Detecta scroll para fixar header (opcional)
  // ===============================================

  function initScrollHeader() {
    const header = document.querySelector('header');
    if (!header) return;

    let lastScroll = 0;
    
    const handleScroll = debounce(() => {
      const currentScroll = window.pageYOffset;
      
      if (currentScroll <= 0) {
        header.classList.remove('scroll-up', 'scroll-down');
        return;
      }
      
      if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
        // Scrolling down
        header.classList.remove('scroll-up');
        header.classList.add('scroll-down');
      } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
        // Scrolling up
        header.classList.remove('scroll-down');
        header.classList.add('scroll-up');
      }
      
      lastScroll = currentScroll;
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });
  }

  // ===============================================
  // Performance: Lazy loading de imagens
  // ===============================================

  function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
      // Browser suporta lazy loading nativo
      const images = document.querySelectorAll('img[data-src]');
      images.forEach(img => {
        img.src = img.dataset.src;
        img.removeAttribute('data-src');
      });
    } else {
      // Fallback: Intersection Observer
      const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            const img = entry.target;
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        });
      });

      const images = document.querySelectorAll('img[data-src]');
      images.forEach(img => imageObserver.observe(img));
    }
  }

  // ===============================================
  // Analytics e tracking (preparado para Google Analytics)
  // ===============================================

  function initAnalytics() {
    // Track clicks em CTAs
    const ctaButtons = document.querySelectorAll('.btn, .nav-cta, .handle');
    
    ctaButtons.forEach(btn => {
      btn.addEventListener('click', function() {
        const label = this.textContent.trim() || this.getAttribute('aria-label') || 'CTA Click';
        
        // Google Analytics 4 (quando configurado)
        if (typeof gtag !== 'undefined') {
          gtag('event', 'cta_click', {
            'event_category': 'engagement',
            'event_label': label,
            'value': 1
          });
        }
        
        // Console log para debug (remover em produção)
        console.log('CTA clicked:', label);
      });
    });
  }

  // ===============================================
  // Tratamento de erros
  // ===============================================

  function initErrorHandling() {
    // Log erros silenciosamente sem quebrar a experiência
    window.addEventListener('error', function(e) {
      console.error('Erro capturado:', e.message);
      // Aqui você pode enviar para um serviço de monitoramento
      // como Sentry, LogRocket, etc.
      return false;
    });

    // Tratamento de promises rejeitadas
    window.addEventListener('unhandledrejection', function(e) {
      console.error('Promise rejeitada:', e.reason);
    });
  }

  // ===============================================
  // Inicialização
  // ===============================================

  function init() {
    // Verifica se DOM está pronto
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', init);
      return;
    }

    try {
      initThemeToggle();
      initSmoothScroll();
      initScrollAnimations();
      initExternalLinks();
      initLazyLoading();
      initAnalytics();
      initErrorHandling();
      
      // Opcional: apenas se quiser header fixo que esconde ao scrollar
      // initScrollHeader();

      console.log('✓ Faty Solutions scripts carregados');
    } catch (error) {
      console.error('Erro ao inicializar scripts:', error);
    }
  }

  // Auto-inicializa
  init();

  // ===============================================
  // API pública (opcional)
  // ===============================================

  window.FatySolutions = {
    version: '1.0.0',
    setTheme: function(theme) {
      if (theme === 'light' || theme === 'dark') {
        document.documentElement.setAttribute('data-theme', theme);
        localStorage.setItem(CONFIG.themeStorageKey, theme);
      }
    },
    getTheme: function() {
      return document.documentElement.getAttribute('data-theme') || 
             (prefersDarkMode() ? 'dark' : 'light');
    }
  };

})();
