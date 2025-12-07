// Анимация шагов при скролле
const stepObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.3,
  rootMargin: '0px 0px -50px 0px'
});

document.querySelectorAll('.timeline-step').forEach(step => {
  stepObserver.observe(step);
});

// Анимация прогресс-бара
function animateProgressBar() {
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    let width = 0;
    const interval = setInterval(() => {
      if (width >= 85) {
        clearInterval(interval);
      } else {
        width++;
        progressFill.style.width = width + '%';
      }
    }, 20);
  }
}

// Запускаем анимацию когда блок становится видимым
const progressObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateProgressBar();
      progressObserver.unobserve(entry.target);
    }
  });
});

const progressSection = document.querySelector('.timeline-step:nth-child(3)');
if (progressSection) {
  progressObserver.observe(progressSection);
}

// Анимация элементов при скролле
const testimonialsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, {
  threshold: 0.2,
  rootMargin: '0px 0px -50px 0px'
});

// Наблюдаем за всеми элементами
document.querySelectorAll('.featured-testimonial, .testimonial-card, .stats-widget, .mini-cases, .sidebar-cta, .video-thumbnail').forEach(element => {
  testimonialsObserver.observe(element);
});

// Имитация воспроизведения видео
document.querySelectorAll('.play-button, .play-indicator').forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    const videoCard = this.closest('.testimonial-video, .video-thumbnail');
    
    // Здесь будет логика открытия модального окна с видео
    console.log('Открытие видео...');
    
    // Временный эффект
    videoCard.style.transform = 'scale(0.95)';
    setTimeout(() => {
      videoCard.style.transform = 'scale(1)';
    }, 150);
  });
});

// Анимация прогресс-баров
function animateProgressBars() {
  const progressFills = document.querySelectorAll('.progress-fill');
  progressFills.forEach(fill => {
    const targetWidth = fill.style.width;
    fill.style.width = '0%';
    
    setTimeout(() => {
      fill.style.transition = 'width 1.5s ease';
      fill.style.width = targetWidth;
    }, 500);
  });
}

// Запускаем анимацию когда блок становится видимым
const progressObservers = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateProgressBars();
      progressObservers.unobserve(entry.target);
    }
  });
});

const testimonialsSection = document.querySelector('.testimonials-cases');
if (testimonialsSection) {
  progressObservers.observe(testimonialsSection);
}