// ========================================
// SCRIPT PRINCIPAL
// ========================================

// Aguarda o DOM carregar completamente
document.addEventListener('DOMContentLoaded', function() {
  
  // =========================================
  // 1. SCROLL SUAVE PARA LINKS INTERNOS
  // =========================================
  const links = document.querySelectorAll('a[href^="#"]');
  
  links.forEach(link => {
    link.addEventListener('click', function(e) {
      const targetId = this.getAttribute('href');
      
      // Verifica se é um link interno (começa com #)
      if (targetId !== '#') {
        e.preventDefault();
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
          // Calcula a posição do elemento considerando a navbar fixa
          const navbarHeight = document.querySelector('.navbar').offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - navbarHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      }
    });
  });

  // =========================================
  // 2. NAVBAR COM EFEITO DE TRANSPARÊNCIA
  // =========================================
  let lastScroll = 0;
  const navbar = document.querySelector('.navbar');
  
  window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
      navbar.style.background = 'rgba(10, 10, 10, 0.98)';
      navbar.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.5)';
    } else {
      navbar.style.background = 'rgba(10, 10, 10, 0.95)';
      navbar.style.boxShadow = 'none';
    }
    
    lastScroll = currentScroll;
  });

  // =========================================
  // 3. ANIMAÇÃO DOS CARDS AO SCROLL (Opcional)
  // =========================================
  // Esta função usa Intersection Observer para animar os cards
  // quando eles entram na tela
  
  const cards = document.querySelectorAll('.project-card');
  
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });
    
    cards.forEach(card => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(30px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  } else {
    // Fallback para navegadores que não suportam Intersection Observer
    cards.forEach(card => {
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
  }

  // =========================================
  // 4. ANIMAÇÃO DAS HABILIDADES
  // =========================================
  const skillItems = document.querySelectorAll('.skill-group li');
  
  skillItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-20px)';
    item.style.transition = `opacity 0.4s ease ${index * 0.05}s, transform 0.4s ease ${index * 0.05}s`;
  });
  
  if ('IntersectionObserver' in window) {
    const skillObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const items = entry.target.querySelectorAll('li');
          items.forEach((item, index) => {
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'translateX(0)';
            }, index * 80);
          });
        }
      });
    }, {
      threshold: 0.1
    });
    
    document.querySelectorAll('.skill-group').forEach(group => {
      skillObserver.observe(group);
    });
  }

  // =========================================
  // 5. ANO ATUAL NO FOOTER (Automático)
  // =========================================
  const footerYear = document.querySelector('.footer span:first-child');
  if (footerYear) {
    const currentYear = new Date().getFullYear();
    footerYear.textContent = `© ${currentYear} · maria izabel`;
  }

  // =========================================
  // 6. CONSOLE LOG (Apenas para fins de debug)
  // =========================================
  console.log('🚀 Site Maria Izabel carregado com sucesso!');
  console.log('✨ Design minimalista black elegante');
});