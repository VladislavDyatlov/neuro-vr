// Анимация появления блоков при скролле
const observerOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, observerOptions);
  
  // Наблюдаем за карточками
  document.querySelectorAll('.problem-card, .solution-card').forEach(card => {
    observer.observe(card);
  });


  // Анимация карточек при скролле
const benefitsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
});

// Наблюдаем за основными карточками
document.querySelectorAll('.benefit-card').forEach(card => {
  benefitsObserver.observe(card);
});

// Наблюдаем за мини-карточками
document.querySelectorAll('.mini-card').forEach(card => {
  benefitsObserver.observe(card);
});

// Параллакс эффект для карточек при движении мыши
document.addEventListener('mousemove', (e) => {
  const cards = document.querySelectorAll('.benefit-card');
  const mouseX = e.clientX / window.innerWidth;
  const mouseY = e.clientY / window.innerHeight;
  
  cards.forEach((card, index) => {
    const speed = (index + 1) * 0.5;
    const x = (mouseX - 0.5) * speed;
    const y = (mouseY - 0.5) * speed;
    
    card.style.transform = `translateY(-10px) translateX(${x}px) translateY(${y}px)`;
  });
});


// Анимация элементов при скролле
const techObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
});

// Наблюдаем за всеми анимируемыми элементами
document.querySelectorAll('.platform-card, .spec-item, .feature-item, .software-demo').forEach(element => {
  techObserver.observe(element);
});

// Анимация прогресс-бара в демо интерфейсе
function animateDemoProgress() {
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    let width = 0;
    const targetWidth = 75;
    const interval = setInterval(() => {
      if (width >= targetWidth) {
        clearInterval(interval);
      } else {
        width++;
        progressFill.style.width = width + '%';
      }
    }, 20);
  }
}

// Запускаем анимацию прогресса когда блок становится видимым
const demoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateDemoProgress();
      demoObserver.unobserve(entry.target);
    }
  });
});

const demoSection = document.querySelector('.software-demo');
if (demoSection) {
  demoObserver.observe(demoSection);
}