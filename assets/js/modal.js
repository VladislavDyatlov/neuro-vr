// ДЕБАГ: Проверяем, что скрипт загружается
console.log("Скрипт модалки загружен!");

document.addEventListener("DOMContentLoaded", function () {
  // ДЕБАГ: Проверяем, что DOM загружен
  console.log("DOM загружен!");

  const openModalBtn = document.getElementById("testModalBtn");
  const modalOverlay = document.getElementById("modalOverlay");
  const modalClose = document.getElementById("modalClose");
  const closeBtn = document.getElementById("closeBtn");
  const submitBtn = document.getElementById("submitBtn");
  const contactForm = document.getElementById("contactForm");

  // ДЕБАГ: Проверяем, что элементы найдены
  console.log("Кнопка открытия:", openModalBtn);
  console.log("Модалка:", modalOverlay);
  console.log("Кнопка закрытия:", modalClose);

  // Открытие модалки
  openModalBtn.addEventListener("click", function () {
    console.log("Кнопка нажата!");
    modalOverlay.classList.add("active");
    console.log("Модалка должна открыться");
  });

  // Закрытие модалки
  function closeModal() {
    modalOverlay.classList.remove("active");
  }

  modalClose.addEventListener("click", closeModal);
  closeBtn.addEventListener("click", closeModal);

  // Закрытие по клику вне модалки
  modalOverlay.addEventListener("click", function (e) {
    if (e.target === modalOverlay) {
      closeModal();
    }
  });

  // Закрытие по клавише Escape
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modalOverlay.classList.contains("active")) {
      closeModal();
    }
  });

  // Отправка формы
  submitBtn.addEventListener("click", function () {
    const fullName = document.getElementById("fullName").value;
    const phoneNumber = document.getElementById("phoneNumber").value;
    const comment = document.getElementById("comment").value;

    if (!fullName || !phoneNumber) {
      alert("Пожалуйста, заполните обязательные поля: ФИО и номер телефона");
      return;
    }

    // Здесь можно добавить отправку данных на сервер
    console.log("Данные формы:", {
      fullName,
      phoneNumber,
      comment,
    });

    alert("Форма успешно отправлена!");
    contactForm.reset();
    closeModal();
  });

  // ДЕБАГ: Принудительно открываем модалку через 2 секунды для теста
  setTimeout(function () {
    console.log("Авто-открытие модалки через 2 секунды...");
    modalOverlay.classList.add("active");
  }, 2000);
});
