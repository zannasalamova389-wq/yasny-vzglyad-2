document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Плавная прокрутка
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    // 2. Анимация главного экрана
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.opacity = '0';
        heroContent.style.transform = 'translateY(20px)';
        heroContent.style.transition = 'opacity 1s ease, transform 1s ease';
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    // 3. Автокопирование ника
    const copyNick = document.getElementById('copy-nick');
    if (copyNick) {
        copyNick.addEventListener('click', () => {
            navigator.clipboard.writeText('@Zhanetka777').then(() => {
                const originalText = copyNick.innerText;
                copyNick.innerText = '✓ Скопировано!';
                copyNick.style.color = '#25D366';
                setTimeout(() => {
                    copyNick.innerText = originalText;
                    copyNick.style.color = '#c29b62';
                }, 2000);
            });
        });
    }

    // 4. Калькулятор (только для главной)
    const checkboxes = document.querySelectorAll('.calc-checkbox');
    const totalPriceEl = document.getElementById('total-price');
    if (checkboxes.length > 0 && totalPriceEl) {
        checkboxes.forEach(box => {
            box.addEventListener('change', () => {
                let total = 0;
                checkboxes.forEach(b => {
                    if (b.checked) total += parseInt(b.value);
                });
                totalPriceEl.textContent = total;
            });
        });
    }

    // 5. Карта дня (только для главной)
    const drawBtn = document.getElementById('draw-card-btn');
    const cardResult = document.getElementById('card-result');
    const cards = [
        { name: "Туз червей", text: "Вас ждет радостное событие или приятная новость. Откройтесь этому чувству." },
        { name: "Дама пик", text: "Будьте осторожны с советами окружающих. Сейчас лучше довериться своей интуиции." },
        { name: "Король треф", text: "В вашем окружении есть влиятельный человек, готовый помочь. Не бойтесь просить." },
        { name: "Валет бубен", text: "День принесет неожиданные возможности. Будьте внимательны к мелочам." },
        { name: "Руна Феху", text: "Символ благополучия. Ваши усилия начнут приносить плоды. Время собирать урожай." },
        { name: "Руна Альгиз", text: "Вы под защитой высших сил. Смело двигайтесь вперед." }
    ];
    if (drawBtn && cardResult) {
        drawBtn.addEventListener('click', () => {
            cardResult.classList.remove('active');
            setTimeout(() => {
                const randomCard = cards[Math.floor(Math.random() * cards.length)];
                cardResult.innerHTML = `
                    <div class="card-title">${randomCard.name}</div>
                    <div class="card-text">${randomCard.text}</div>
                `;
                cardResult.classList.add('active');
            }, 300);
        });
    }

    // 6. FAQ (только для главной)
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
        });
    });

    // 7. Отправка формы и модальное окно (только для главной)
    const contactForm = document.getElementById('contact-form');
    const customModal = document.getElementById('custom-modal');
    const closeModalBtn = document.getElementById('close-modal');

    if (contactForm) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault(); 
            const formData = new FormData(contactForm);
            const response = await fetch(contactForm.action, {
                method: 'POST',
                body: formData,
                headers: { 'Accept': 'application/json' }
            });

            if (response.ok) {
                contactForm.reset(); 
                customModal.classList.add('show'); 
            } else {
                alert('Ой, что-то пошло не так. Попробуйте написать мне в Telegram.');
            }
        });
    }

    if (closeModalBtn) {
        closeModalBtn.addEventListener('click', () => {
            customModal.classList.remove('show');
        });
    }

    if (customModal) {
        customModal.addEventListener('click', (e) => {
            if (e.target === customModal) {
                customModal.classList.remove('show');
            }
        });
    }

    // 8. Плавающая кнопка копирования ника (только для главной)
    const floatCopyBtn = document.getElementById('floating-copy-btn');
    if (floatCopyBtn) {
        floatCopyBtn.addEventListener('click', () => {
            navigator.clipboard.writeText('@Zhanetka777').then(() => {
                alert('Ник @Zhanetka777 скопирован! Откройте приложение Telegram и вставьте его в поиск.');
            }).catch(err => {
                alert('Ошибка копирования. Ваш ник: @Zhanetka777');
            });
        });
    }

    // 9. СЕКРЕТНЫЙ ЛОГОТИП (7 КЛИКОВ) - РАБОТАЕТ НА ВСЕХ СТРАНИЦАХ
    const secretLogo = document.getElementById('secret-logo');
    const secretMessage = document.getElementById('secret-message');
    const closeSecretBtn = document.getElementById('close-secret');
    let clickCount = 0;
    let clickTimer;

    if (secretLogo && secretMessage) {
        secretLogo.addEventListener('click', (e) => {
            // Блокируем переход по ссылке, чтобы успеть посчитать клики
            e.preventDefault(); 
            clickCount++;

            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                // Если кликнули 1 раз и это ссылка, переходим
                if (clickCount === 1 && secretLogo.tagName === 'A') {
                    window.location.href = secretLogo.getAttribute('href');
                }
                clickCount = 0;
            }, 500); // Ждем полсекунды

            if (clickCount === 7) {
                secretMessage.classList.add('active');
                clickCount = 0;
                clearTimeout(clickTimer);
            }
        });

        if (closeSecretBtn) {
            closeSecretBtn.addEventListener('click', () => secretMessage.classList.remove('active'));
        }
        secretMessage.addEventListener('click', (e) => {
            if (e.target === secretMessage) secretMessage.classList.remove('active');
        });
    }
    
    // 10. Логика теста (только для quiz.html)
    window.showResult = function(type) {
        document.querySelectorAll('.result-text').forEach(el => el.style.display = 'none');
        document.getElementById('result-' + type).style.display = 'block';
        document.getElementById('quiz-cta').style.display = 'inline-block';
    };
});
/* ================= ЛОГИКА ДЛЯ ТЕСТА (quiz.html) ================= */
// Используем window, чтобы функция была доступна из HTML-кнопок
window.userChoice = '';

window.nextStep = function(step, choice) {
    // Сохраняем выбор на первом шаге
    if (step === 2) window.userChoice = choice;

    // Скрываем все шаги
    document.querySelectorAll('.quiz-step').forEach(el => el.style.display = 'none');
    // Показываем нужный шаг
    const targetStep = document.getElementById('step' + step);
    if (targetStep) targetStep.style.display = 'block';
};

window.finishQuiz = function() {
    // Скрываем шаги
    document.querySelectorAll('.quiz-step').forEach(el => el.style.display = 'none');
    
    // Показываем результат
    const resultDiv = document.getElementById('quiz-result');
    const resultText = document.getElementById('result-text');
    
    if (resultDiv && resultText) {
        // Формируем текст в зависимости от первого выбора
        if (window.userChoice === 'love') {
            resultText.innerHTML = "Карты говорят, что в отношениях вы слишком много додумываете за другого человека. Пора отпустить контроль. Встреча, которая изменит всё, уже близко.";
        } else if (window.userChoice === 'work') {
            resultText.innerHTML = "Сейчас период затишья перед бурей. Не делайте резких движений, собирайте ресурсы. Скоро появится возможность, которая принесет стабильность.";
        } else {
            resultText.innerHTML = "Вам нужно больше времени проводить в тишине. Ваша интуиция сейчас на пике, но вы заглушаете ее чужими советами. Доверьтесь себе.";
        }

        resultDiv.style.display = 'block';
    }
};