// ===== СЛАЙДЕР =====
const slider = document.querySelector('.slider');
const prevButton = document.querySelector('.prev-button');
const nextButton = document.querySelector('.next-button');
const slides = Array.from(slider.querySelectorAll('img'));
const slideCount = slides.length;
let slideIndex = 0;

prevButton.addEventListener('click', showPreviousSlide);
nextButton.addEventListener('click', showNextSlide);

function showPreviousSlide() {
    slideIndex = (slideIndex - 1 + slideCount) % slideCount;
    updateSlider();
}

function showNextSlide() {
    slideIndex = (slideIndex + 1) % slideCount;
    updateSlider();
}

function updateSlider() {
    const offset = -slideIndex * 100;
    slider.style.transform = `translateX(${offset}%)`;
}

// ===== ПОЛНОЭКРАННЫЙ ПРОСМОТР =====
const fullscreenContainer = document.getElementById('fullscreen-container');
const fullscreenImage = document.getElementById('fullscreen-image');

function openFullscreenImage(element) {
    fullscreenImage.src = element.src;
    fullscreenContainer.classList.remove('hidden');
}

function closeFullscreenImage() {
    fullscreenContainer.classList.add('hidden');
    fullscreenImage.src = '';
}

fullscreenContainer.addEventListener('click', function (e) {
    if (e.target === fullscreenContainer) {
        closeFullscreenImage();
    }
});

document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
        closeFullscreenImage();
    }
});

// ===== КНОПКА ВВЕРХ =====
const scrollToTopButton = document.getElementById('scrollToTopButton');

window.addEventListener('scroll', function () {
    if (window.scrollY > 300) {
        scrollToTopButton.classList.add('show');
    } else {
        scrollToTopButton.classList.remove('show');
    }
});

scrollToTopButton.addEventListener('click', function () {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== ПРОВЕРКА КАПЧИ =====
const form = document.querySelector('.obratnuj-zvonok');
const captchaInput = document.querySelector('input[name="captcha"]');

// Добавляем проверку на существование формы, чтобы не было ошибок в консоли
if (form && captchaInput) {
    form.addEventListener('submit', function(e) {
        // Берем значение из поля ввода
        const userAnswer = captchaInput.value; 
        
        // Эталонный ответ (строго с регистром)
        const correctAnswer = "RecApb6a"; 

        // Если НЕ совпадает - блокируем
        if (userAnswer !== correctAnswer) {
            e.preventDefault(); // Останавливаем отправку
            alert("❌ Ошибка: Капча введена неверно.\nОбратите внимание на заглавные и строчные буквы.");
            captchaInput.focus(); 
            return; // Выходим из функции
        }

        // Если совпадает - пропускаем и показываем успех
        e.preventDefault(); // Отменяем реальную отправку на сервер
        alert("✅ Успешно! Ваша заявка отправлена. Мы свяжемся с вами.");
        form.reset(); // Очищаем форму
    });
}