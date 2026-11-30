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

    // 3. Автокопирование ника (при клике на текст)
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

    // 4. Калькулятор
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

    // 5. Карта дня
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

    // 6. FAQ
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const item = question.parentElement;
            item.classList.toggle('active');
        });
    });

    // 7. Отправка формы и модальное окно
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

    // 8. Плавающая кнопка копирования ника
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

    // 9. СЕКРЕТНЫЙ ЛОГОТИП (7 КЛИКОВ)
    const secretLogo = document.getElementById('secret-logo');
    const secretMessage = document.getElementById('secret-message');
    const closeSecretBtn = document.getElementById('close-secret');
    let clickCount = 0;
    let clickTimer;

    if (secretLogo && secretMessage) {
        secretLogo.addEventListener('click', (e) => {
            clickCount++;

            clearTimeout(clickTimer);
            clickTimer = setTimeout(() => {
                clickCount = 0;
            }, 3000);

            if (clickCount === 7) {
                secretMessage.classList.add('active');
                clickCount = 0;
            }
        });

        if (closeSecretBtn) {
            closeSecretBtn.addEventListener('click', () => {
                secretMessage.classList.remove('active');
            });
        }

        secretMessage.addEventListener('click', (e) => {
            if (e.target === secretMessage) {
                secretMessage.classList.remove('active');
            }
        });
    }
});