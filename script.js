// Элементы управления
const elements = {
    intro: document.getElementById('intro'),
    introVideo: document.getElementById('introVideo'),
    skipIntro: document.getElementById('skipIntro'),
    countdown: document.getElementById('countdown'),
    mainContent: document.getElementById('mainContent'),
    personContainer: document.querySelector('.person-container'),
    person: document.querySelector('.person'),
    shark: document.querySelector('.shark'),
    shark2: document.querySelector('.shark2'),
    seaBackground: document.querySelector('.sea-background'),
    beachBackground: document.querySelector('.beach-background'),
    secondShark: document.getElementById('secondShark'),
    personImage: document.querySelector('.person-image'),
    credits: document.getElementById('credits'),
    newsTicker: document.querySelector('.news-ticker'),
    shark1Image: document.querySelector('.shark1-image'),
    shark2Image: document.querySelector('.shark2-image'),
    restartButton: document.getElementById('restartButton'),
    payButton: document.getElementById('payButton'),
    introMusic: document.getElementById('introMusic'),
    mainMusic: document.getElementById('mainMusic'),
    muteIntro: document.getElementById('muteIntro'),
    muteMain: document.getElementById('muteMain'),
    suspect: document.querySelector('.suspect'),
    suspectImage: document.getElementById('suspectImage')
};

// Переменные для управления сценарием
let scriptTimers = [];
let skipTimer;
let countdownValue = 5;

// Состояния музыки
let isIntroMusicMuted = false;
let isMainMusicMuted = false;

// Создаем модальное окно оплаты
const paymentModal = document.createElement('div');
paymentModal.className = 'payment-modal';
paymentModal.innerHTML = `
    <div class="payment-content">
        <h2>Оплата выхода</h2>
        <p>Для выхода из приложения необходимо оплатить 300 рублей.</p>
        <div class="payment-buttons">
            <button class="confirm-pay">Оплатить 300 руб</button>
            <button class="cancel-pay">Отмена</button>
        </div>
    </div>
`;
document.body.appendChild(paymentModal);

// Функция для запуска основного сценария
function startMainScenario() {
    // Очищаем предыдущие таймеры
    scriptTimers.forEach(timer => clearTimeout(timer));
    scriptTimers = [];
    
    // Сброс состояний элементов
    resetElements();
    
    // Запускаем основную музыку
    if (elements.mainMusic) {
        elements.mainMusic.currentTime = 0;
        elements.mainMusic.volume = isMainMusicMuted ? 0 : 0.5;
        elements.mainMusic.play().catch(e => console.log('Автовоспроизведение основной музыки заблокировано:', e));
    }
    
    // Сценарий диалога
    const script = [
        { time: 5000, element: 'person', text: 'Человек: Ха ха ха Акула, на берегу ты меня не тронешь!' },
        { time: 5000, element: 'shark', text: 'Акула: Вот чёрт на берегу я бессилен!' },
        { time: 5000, updateStyle: () => {
            if (elements.beachBackground) {
                elements.beachBackground.classList.add('active');
            }
        }},
        { time: 10000, element: 'shark', text: 'Акула: Ничего я позову своих братьев!' },
        { time: 11000, updateStyle: () => {
            if (elements.secondShark) {
                elements.secondShark.classList.remove('hidden');
            }
        }},
        { time: 12000, element: 'shark2', text: 'Акула2: Здорово бро!' },
        { time: 13000, element: 'suspect', text: 'Подозревающий: Что-то тут не так... Эти акулы что-то замышляют!' },
        { time: 14000, element: 'shark', text: 'Акула: Привет бро, помоги мне съесть этого человека.' },
        { time: 15000, element: 'shark2', text: 'Акула2: Не могу, я застрял на берегу вместе с тобой' },
        { time: 16000, element: 'suspect', text: 'Подозревающий: Так и знал! Они хотят напасть на человека!' },
        { time: 18000, element: 'shark', text: 'Акула: Блин, что-то я об этом не подумал' },
        { time: 19000, element: 'shark2', text: 'Акула2: Тупанули!' },
        { time: 20000, element: 'suspect', text: 'Подозревающий: Надо предупредить его! Эй, человек, осторожно!' },
        { time: 21000, element: 'person', text: 'Человек: Ну вы конечно даёте, туда вас!' },
        { time: 22000, updateStyle: () => {
            if (elements.beachBackground) {
                elements.beachBackground.classList.remove('active');
            }
        }},
        { time: 23000, element: 'suspect', text: 'Подозревающий: Он меня не слышит! Что же делать?!' },
        { time: 25000, element: 'shark', text: 'Акула: Ну ты попал!' },
        { time: 26000, element: 'shark2', text: 'Акула2: Теперь тебе ничего не поможет!' },
        { time: 27000, element: 'suspect', text: 'Подозревающий: О нет! Сейчас произойдет трагедия!' },
        { time: 28000, element: 'person', text: 'Человек: Ну видимо мне конец!' },
        { time: 30000, updateStyle: () => {
            if (elements.seaBackground) {
                elements.seaBackground.classList.add('danger');
            }
            if (elements.person) {
                elements.person.textContent = 'умер!';
            }
            // Покраснение человека
            if (elements.personImage) {
                elements.personImage.classList.add('red');
            }
            // Подозревающий в шоке
            if (elements.suspect) {
                elements.suspect.textContent = 'Подозревающий: О БОЖЕ! НЕТ!';
                elements.suspect.style.color = '#e74c3c';
            }
            if (elements.suspectImage) {
                elements.suspectImage.style.filter = 'grayscale(100%)';
                elements.suspectImage.style.borderColor = '#e74c3c';
            }
            // Обновление бегущей строки
            updateNewsTicker("КОЛЛЕДЖ: КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ КОЛЛЕДЖ");
            // Плавное исчезновение человека
            setTimeout(() => {
                if (elements.personContainer) {
                    elements.personContainer.classList.add('fade-out');
                }
            }, 1000);
        }},
        { time: 32000, updateStyle: () => {
            if (elements.seaBackground) {
                elements.seaBackground.classList.remove('danger');
            }
        }},
        { time: 33000, element: 'suspect', text: 'Подозревающий: Я же предупреждал... Теперь поздно...' },
        { time: 34000, element: 'shark', text: 'Акула: Ну всё бро поплыли' },
        { time: 36000, element: 'shark2', text: 'Акула2: Поплыли' },
        { time: 37000, updateStyle: () => {
            // Акулы уплывают в воду
            if (elements.shark1Image) {
                elements.shark1Image.classList.add('swimming');
            }
            if (elements.shark2Image) {
                elements.shark2Image.classList.add('swimming');
            }
        }},
        { time: 38000, element: 'suspect', text: 'Подозревающий: И эти твари просто уплывают... КО МНЕ😱😱😱' },
        { time: 40000, updateStyle: () => {
            // Показ титров
            if (elements.credits) {
                elements.credits.classList.add('active');
            }
            // Обновление бегущей строки для финала
            updateNewsTicker("Извините пожалуйста!: Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста!");
        }}
    ];

    // Запуск сценария
    script.forEach(({ time, element, text, updateStyle }) => {
        const timer = setTimeout(() => {
            if (element && elements[element]) {
                elements[element].textContent = text;
            }
            if (updateStyle) {
                updateStyle();
            }
        }, time);
        scriptTimers.push(timer);
    });

    // Остановка анимации персонажа через 5 секунд
    const pauseTimer = setTimeout(() => {
        if (elements.person) {
            elements.person.classList.add('paused');
        }
    }, 5000);
    scriptTimers.push(pauseTimer);
}

// Функция для обновления текста в бегущей строке
function updateNewsTicker(newText) {
    const tickerContent = document.querySelector('.ticker-content');
    if (tickerContent) {
        const newsItems = tickerContent.querySelectorAll('.news-item');
        newsItems.forEach(item => {
            item.textContent = newText;
        });
    }
}

// Функция для сброса состояний элементов
function resetElements() {
    if (elements.person) elements.person.textContent = 'Человек: ААААААА это АКУЛА!!!';
    if (elements.shark) elements.shark.textContent = 'Акула: Я тебя щас ам ам ам!!!';
    if (elements.shark2) elements.shark2.textContent = '';
    if (elements.suspect) {
        elements.suspect.textContent = '';
        elements.suspect.style.color = '';
    }
    
    if (elements.personContainer) elements.personContainer.classList.remove('fade-out');
    if (elements.personImage) elements.personImage.classList.remove('red');
    if (elements.person) elements.person.classList.remove('paused');
    
    if (elements.secondShark) elements.secondShark.classList.add('hidden');
    if (elements.shark1Image) elements.shark1Image.classList.remove('swimming');
    if (elements.shark2Image) elements.shark2Image.classList.remove('swimming');
    
    if (elements.seaBackground) elements.seaBackground.classList.remove('danger');
    if (elements.beachBackground) elements.beachBackground.classList.remove('active');
    
    if (elements.credits) elements.credits.classList.remove('active');
    
    if (elements.suspectImage) {
        elements.suspectImage.style.filter = '';
        elements.suspectImage.style.borderColor = '';
    }
    
    // updateNewsTicker("Извините пожалуйста!: Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста! Извините пожалуйста!");
}

// Функция для завершения интро и начала основной сцены
function endIntro() {
    // Останавливаем таймер обратного отсчета
    if (skipTimer) clearInterval(skipTimer);
    
    // Останавливаем музыку интро
    if (elements.introMusic) {
        elements.introMusic.pause();
        elements.introMusic.currentTime = 0;
    }
    
    // Скрываем интро
    if (elements.intro) {
        elements.intro.style.display = 'none';
    }
    
    // Показываем основной контент
    if (elements.mainContent) {
        elements.mainContent.style.display = 'block';
    }
    
    // Запускаем основной сценарий
    startMainScenario();
    
    // Инициализация - скрыть вторую акулу в начале
    if (elements.secondShark) {
        elements.secondShark.classList.add('hidden');
    }
}

// Функция для запуска обратного отсчета кнопки пропуска
function startSkipCountdown() {
    countdownValue = 5;
    
    skipTimer = setInterval(() => {
        countdownValue--;
        
        if (elements.countdown) {
            elements.countdown.textContent = countdownValue;
        }
        
        if (countdownValue <= 0) {
            clearInterval(skipTimer);
            if (elements.skipIntro) {
                elements.skipIntro.disabled = true;
                elements.skipIntro.textContent = 'Пропустить интро';
            }
        }
    }, 1000);
}

// Функция для перезапуска всей истории с интро
function restartStory() {
    // Очищаем все таймеры
    scriptTimers.forEach(timer => clearTimeout(timer));
    scriptTimers = [];
    if (skipTimer) clearInterval(skipTimer);
    
    // Останавливаем основную музыку
    if (elements.mainMusic) {
        elements.mainMusic.pause();
        elements.mainMusic.currentTime = 0;
    }
    
    // Скрываем основной контент и титры
    if (elements.mainContent) elements.mainContent.style.display = 'none';
    if (elements.credits) elements.credits.classList.remove('active');
    
    // Показываем интро
    if (elements.intro) {
        elements.intro.style.display = 'flex';
    }
    
    // Перезапукаем видео и музыку интро
    if (elements.introVideo) {
        elements.introVideo.currentTime = 0;
        elements.introVideo.play().catch(e => console.log('Автовоспроизведение видео заблокировано:', e));
    }
    
    if (elements.introMusic) {
        elements.introMusic.currentTime = 0;
        elements.introMusic.volume = isIntroMusicMuted ? 0 : 0.5;
        elements.introMusic.play().catch(e => console.log('Автовоспроизведение музыки интро заблокировано:', e));
    }
    
    // Запускаем обратный отсчет для кнопки пропуска
    startSkipCountdown();
    
    // Сбрасываем состояния элементов
    resetElements();
}

// Функция для показа модального окна оплаты
function showPaymentModal() {
    paymentModal.classList.add('active');
}

// Функция для скрытия модального окна оплаты
function hidePaymentModal() {
    paymentModal.classList.remove('active');
}

// Функция для обработки оплаты
function processPayment() {
    alert('Оплата прошла успешно! Спасибо за поддержку проекта!');
    hidePaymentModal();
    // Здесь можно добавить реальную логику оплаты
}

// Функции для управления музыкой
function toggleIntroMusic() {
    if (elements.introMusic) {
        isIntroMusicMuted = !isIntroMusicMuted;
        elements.introMusic.volume = isIntroMusicMuted ? 0 : 0.5;
        elements.muteIntro.textContent = isIntroMusicMuted ? '🔇' : '🔊';
    }
}

function toggleMainMusic() {
    if (elements.mainMusic) {
        isMainMusicMuted = !isMainMusicMuted;
        elements.mainMusic.volume = isMainMusicMuted ? 0 : 0.5;
        elements.muteMain.textContent = isMainMusicMuted ? '🔇' : '🔊';
    }
}

// Обработчики событий для интро
if (elements.introVideo) {
    // Когда видео заканчивается
    elements.introVideo.addEventListener('ended', endIntro);
    
    // Если видео не может загрузиться, запускаем сценарий через 3 секунды
    elements.introVideo.addEventListener('error', () => {
        console.error('Ошибка загрузки видео интро');
        setTimeout(endIntro, 3000);
    });
}

// Обработчик для кнопки пропуска интро
if (elements.skipIntro) {
    elements.skipIntro.addEventListener('click', endIntro);
}

// Обработчик для кнопки перезапуска
if (elements.restartButton) {
    elements.restartButton.addEventListener('click', restartStory);
}

// Обработчик для кнопки оплаты
if (elements.payButton) {
    elements.payButton.addEventListener('click', showPaymentModal);
}

// Обработчики для модального окна оплаты
const confirmPay = document.querySelector('.confirm-pay');
const cancelPay = document.querySelector('.cancel-pay');

if (confirmPay) {
    confirmPay.addEventListener('click', processPayment);
}

if (cancelPay) {
    cancelPay.addEventListener('click', hidePaymentModal);
}

// Обработчики для кнопок управления музыкой
if (elements.muteIntro) {
    elements.muteIntro.addEventListener('click', toggleIntroMusic);
}

if (elements.muteMain) {
    elements.muteMain.addEventListener('click', toggleMainMusic);
}

// Закрытие модального окна при клике вне его
paymentModal.addEventListener('click', (e) => {
    if (e.target === paymentModal) {
        hidePaymentModal();
    }
});

// Инициализация при загрузке страницы
window.addEventListener('load', function() {
    // Запускаем обратный отсчет для кнопки пропуска
    startSkipCountdown();
    
    // Скрываем основной контент до окончания интро
    if (elements.mainContent) {
        elements.mainContent.style.display = 'none';
    }
    
    // Запускаем музыку интро
    if (elements.introMusic) {
        elements.introMusic.volume = 0.5;
        elements.introMusic.play().catch(e => {
            console.log('Автовоспроизведение музыки интро заблокировано:', e);
            // Показываем уведомление, что нужно взаимодействие
            elements.muteIntro.style.borderColor = 'red';
        });
    }
});

// Отладочная информация
console.log('Приложение загружено, ожидание интро:', elements);