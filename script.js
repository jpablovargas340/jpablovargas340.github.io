// Efecto de carga suave
document.addEventListener('DOMContentLoaded', function() {
  // Animación del botón de saludo
  const btnSaludo = document.getElementById("btnSaludo");
  
  const mensajes = [
    "¡Hola! Gracias por visitar mi perfil profesional 👋📊",
    "¡Bienvenido! Espero que te interesen mis proyectos de datos 🚀",
    "¡Hola! Soy especialista en análisis e ingeniería de datos 📈",
    "¿Listo para hablar sobre tu próximo proyecto de datos? 💡",
    "¡Gracias por visitar! Conectemos en LinkedIn o GitHub 🔗",
    "¡Hola! Estoy disponible para colaborar en proyectos de IA y datos 🤖"
  ];
  
  let messageIndex = 0;
  
  btnSaludo.addEventListener("click", function() {
    const mensaje = mensajes[messageIndex % mensajes.length];
    alert(mensaje);
    messageIndex++;
    
    // Efecto visual de click
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = 'scale(1)';
    }, 100);
  });
  
  // Efecto de scroll suave para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
  
  // Animar elementos al hacer scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);
  
  // Observar elementos para animación
  document.querySelectorAll('.project-card, .skill-category').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    observer.observe(el);
  });
  
  // Agregar efecto hover a las tarjetas de proyecto
  document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function() {
      this.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1)';
    });
    card.addEventListener('mouseleave', function() {
      this.style.boxShadow = '';
    });
  });
});
