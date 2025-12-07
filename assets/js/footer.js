// Анимация появления элементов
const ctaObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, {
    threshold: 0.3,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Наблюдаем за основными элементами CTA
  document.querySelectorAll('.cta-content, .cta-form-container').forEach(element => {
    ctaObserver.observe(element);
  });
  
  // Наблюдаем за преимуществами с задержкой
  const benefitsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, parseInt(entry.target.dataset.delay || 0));
      }
    });
  });
  
  document.querySelectorAll('.benefit-item').forEach((item, index) => {
    item.dataset.delay = index * 100;
    benefitsObserver.observe(item);
  });
  
  // Обработка формы
  const consultationForm = document.getElementById('consultation-form');
  if (consultationForm) {
    consultationForm.addEventListener('submit', async function(e) {
      e.preventDefault();
      
      const submitButton = this.querySelector('.submit-button');
      const buttonText = submitButton.querySelector('.button-text');
      const buttonLoader = submitButton.querySelector('.button-loader');
      
      // Показываем loader
      submitButton.classList.add('loading');
      
      // Имитация отправки формы
      try {
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Здесь будет реальная отправка на сервер
        console.log('Форма отправлена:', {
          name: this.name.value,
          phone: this.phone.value,
          email: this.email.value,
          comment: this.comment.value
        });
        
        // Успешная отправка
        showSuccessMessage();
        this.reset();
        
      } catch (error) {
        console.error('Ошибка отправки:', error);
        showErrorMessage();
      } finally {
        submitButton.classList.remove('loading');
      }
    });
  }
  
  // Валидация телефона
  const phoneInput = document.getElementById('phone');
  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      let value = this.value.replace(/\D/g, '');
      
      if (value.length === 0) {
        this.value = '';
      } else if (value.length === 1) {
        this.value = '+7 (' + value;
      } else if (value.length <= 4) {
        this.value = '+7 (' + value.substring(1);
      } else if (value.length <= 7) {
        this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4);
      } else if (value.length <= 9) {
        this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7);
      } else {
        this.value = '+7 (' + value.substring(1, 4) + ') ' + value.substring(4, 7) + '-' + value.substring(7, 9) + '-' + value.substring(9, 11);
      }
    });
  }
  
  // Вспомогательные функции
  function showSuccessMessage() {
    // Можно добавить красивый toast или модальное окно
    alert('Спасибо! Мы свяжемся с вами в течение 15 минут!');
  }
  
  function showErrorMessage() {
    alert('Произошла ошибка. Пожалуйста, попробуйте еще раз или позвоните нам.');
  }
  
  // Плавная прокрутка для ссылок в футере
  document.querySelectorAll('.footer-nav a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });