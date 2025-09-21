// Ждем загрузки страницы
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Скрипт Антарктики загружен!');
    
    // Элементы навигации
    const navbar = document.querySelector('.navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Элементы животного мира
    const animalCards = document.querySelectorAll('.animal-card');
    const selectorBtns = document.querySelectorAll('.selector-btn');
    
    // Элементы формы
    const contactForm = document.querySelector('.contact-form');
    const scrollIndicator = document.querySelector('.scroll-indicator');
    
    // CTA кнопка
    const ctaButton = document.querySelector('.cta-button');
    
    // Отладочная информация
    console.log('🔍 Проверяем элементы:');
    console.log('- CTA кнопка:', ctaButton ? '✅ Найдена' : '❌ Не найдена');
    console.log('- Навигация:', navbar ? '✅ Найдена' : '❌ Не найдена');
    console.log('- Секция #about:', document.querySelector('#about') ? '✅ Найдена' : '❌ Не найдена');
    console.log('- Секция #contact:', document.querySelector('#contact') ? '✅ Найдена' : '❌ Не найдена');
    
    // Изменение навигации при прокрутке
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Анимация появления элементов при прокрутке
        animateOnScroll();
    });
    
    // Мобильное меню
    hamburger?.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('menu-open');
    });
    
    // Закрытие мобильного меню при клике на ссылку
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.classList.remove('menu-open');
        });
    });
    
    // Плавная прокрутка для навигационных ссылок
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const navHeight = navbar.offsetHeight;
                const targetPosition = targetSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Обработчик для индикатора прокрутки
    scrollIndicator?.addEventListener('click', function() {
        const aboutSection = document.querySelector('#about');
        if (aboutSection) {
            const navHeight = navbar.offsetHeight;
            const targetPosition = aboutSection.offsetTop - navHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
    
    // CTA кнопка - улучшенная функциональность
    if (ctaButton) {
        console.log('🔵 CTA кнопка найдена!');
        
        ctaButton.addEventListener('click', function(e) {
            console.log('🔄 Клик по CTA кнопке!');
            
            // Предотвращаем стандартное поведение
            e.preventDefault();
            
            // Добавляем эффект клика
            ctaButton.style.transform = 'translateY(-2px) scale(0.98)';
            
            setTimeout(() => {
                ctaButton.style.transform = '';
            }, 150);
            
            // Показываем уведомление о начале исследования
            showNotification('🐧 Начинаем исследование Антарктики! Полистайте вниз чтобы узнать больше.', 'info');
            
            // Прокручиваем к следующей секции (О континенте)
            const aboutSection = document.querySelector('#about');
            if (aboutSection) {
                console.log('🎯 Прокручиваем к секции "O континенте"');
                
                const navHeight = navbar ? navbar.offsetHeight : 80;
                const targetPosition = aboutSection.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
                
                // Через некоторое время предложим перейти в галерею
                setTimeout(() => {
                    showNotification('📸 Посмотрите нашу галерею фотографий! Нажмите "Галерея" в меню.', 'info');
                }, 3000);
            } else {
                console.error('❌ Секция #about не найдена!');
                // Как запасной вариант - прокручиваем к контактам
                const contactSection = document.querySelector('#contact');
                if (contactSection) {
                    const navHeight = navbar ? navbar.offsetHeight : 80;
                    const targetPosition = contactSection.offsetTop - navHeight;
                    
                    window.scrollTo({
                        top: targetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    } else {
        console.error('❌ CTA кнопка не найдена! Проверьте класс .cta-button');
    }
    
    // Переключение карточек животных - НОВАЯ СИСТЕМА
    console.log('🔍 Проверяем селекторы животных:');
    console.log('- Кнопки селектора:', selectorBtns.length, 'найдено');
    console.log('- Карточки животных:', animalCards.length, 'найдено');
    
    // Добавляем отладочную информацию
    selectorBtns.forEach((btn, index) => {
        const target = btn.getAttribute('data-target');
        console.log(`- Кнопка ${index + 1}: data-target="${target}"`);
    });
    
    animalCards.forEach((card, index) => {
        const animal = card.getAttribute('data-animal');
        console.log(`- Карточка ${index + 1}: data-animal="${animal}"`);
    });
    
    // Функция переключения животных
    function switchAnimal(targetAnimal) {
        console.log(`🔄 Переключаемся на: ${targetAnimal}`);
        
        // Убираем активный класс у всех кнопок
        selectorBtns.forEach(btn => {
            btn.classList.remove('active');
            console.log(`Убрали active с кнопки: ${btn.getAttribute('data-target')}`);
        });
        
        // Добавляем активный класс нужной кнопке
        const activeBtn = document.querySelector(`[data-target="${targetAnimal}"]`);
        if (activeBtn) {
            activeBtn.classList.add('active');
            console.log(`✅ Добавили active для кнопки: ${targetAnimal}`);
        } else {
            console.error(`❌ Не найдена кнопка с data-target="${targetAnimal}"`);
        }
        
        // Скрываем все карточки животных
        animalCards.forEach(card => {
            card.classList.remove('active');
            card.style.display = 'none';
            console.log(`Скрыли карточку: ${card.getAttribute('data-animal')}`);
        });
        
        // Показываем нужную карточку
        const targetCard = document.querySelector(`[data-animal="${targetAnimal}"]`);
        if (targetCard) {
            setTimeout(() => {
                targetCard.style.display = 'grid';
                setTimeout(() => {
                    targetCard.classList.add('active');
                    console.log(`✅ Показали карточку: ${targetAnimal}`);
                }, 50);
            }, 100);
        } else {
            console.error(`❌ Не найдена карточка с data-animal="${targetAnimal}"`);
        }
    }
    
    // Добавляем обработчики для кнопок
    selectorBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const target = this.getAttribute('data-target');
            console.log(`🖱️ Клик по кнопке: ${target}`);
            
            // Добавляем визуальный эффект клика
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            switchAnimal(target);
        });
        
        // Добавляем эффекты наведения
        btn.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = 'translateY(-2px)';
            }
        });
        
        btn.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.transform = '';
            }
        });
    });
    
    // Инициализируем показ пингвинов по умолчанию
    setTimeout(() => {
        switchAnimal('penguins');
        console.log('🐧 Инициализировали показ пингвинов');
    }, 500);
    
    // СИСТЕМА АВТОРИЗАЦИИ
    const authModal = document.getElementById('authModal');
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    const authTabs = document.querySelectorAll('.auth-tab');
    const authForms = document.querySelectorAll('.auth-form');
    const demoBtn = document.getElementById('demoLogin');
    
    console.log('🔐 Инициализация системы авторизации');
    
    // Проверяем наличие элементов авторизации
    console.log('🔍 Проверяем элементы авторизации:');
    console.log('- Модальное окно:', authModal ? '✅ Найдено' : '❌ Не найдено');
    console.log('- Вкладки:', authTabs.length, 'найдено');
    console.log('- Формы:', authForms.length, 'найдено');
    console.log('- Форма входа:', loginForm ? '✅' : '❌');
    console.log('- Форма регистрации:', registerForm ? '✅' : '❌');
    
    // Дополнительная диагностика
    authTabs.forEach((tab, i) => {
        console.log(`- Вкладка ${i + 1}: "${tab.textContent}", data-tab="${tab.getAttribute('data-tab')}"`);
    });
    
    authForms.forEach((form, i) => {
        console.log(`- Форма ${i + 1}: id="${form.id}", active=${form.classList.contains('active')}"`);
    });
    
    // КРИТИЧЕСКАЯ ПРОВЕРКА
    if (authTabs.length === 0) {
        console.error('❌ КРИТИЧЕСКАЯ ОШИБКА: Вкладки авторизации не найдены!');
        return;
    }
    
    if (!loginForm || !registerForm) {
        console.error('❌ КРИТИЧЕСКАЯ ОШИБКА: Формы авторизации не найдены!');
        return;
    }
    
    // Переключение вкладок (Вход/Регистрация)
    authTabs.forEach((tab, index) => {
        console.log(`Добавляем обработчик к вкладке ${index + 1}:`, tab.textContent);
        
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            const targetTab = this.getAttribute('data-tab');
            console.log(`🔄 Клик по вкладке: ${targetTab}`);
            
            // Добавляем визуальный эффект
            this.style.transform = 'scale(0.95)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Принудительно убираем active у всех вкладок
            console.log('🔄 Принудительно удаляем active классы...');
            authTabs.forEach((t, i) => {
                t.classList.remove('active');
                // Также сбрасываем стили на всякий случай
                t.style.background = '';
                t.style.transform = '';
                console.log(`❌ Удалили active с вкладки ${i + 1}: "${t.textContent}"`);
            });
            
            // Принудительно добавляем к текущей
            setTimeout(() => {
                this.classList.add('active');
                console.log(`✅ Добавили active к вкладке: "${this.textContent}" (${targetTab})`);
                
                // Проверяем результат
                const activeCount = document.querySelectorAll('.auth-tab.active').length;
                console.log(`🔍 Проверка: активных вкладок = ${activeCount}`);
                
                if (activeCount !== 1) {
                    console.error(`❌ Ошибка: активных вкладок должно быть 1, а не ${activeCount}`);
                    // Сильное исправление
                    authTabs.forEach(tab => tab.classList.remove('active'));
                    this.classList.add('active');
                    console.log('🔧 Принудительно исправили!');
                }
            }, 10);
            
            // Плавное переключение форм с анимациями
            const activeForm = document.querySelector('.auth-form.active');
            const targetForm = targetTab === 'login' ? loginForm : registerForm;
            
            if (activeForm && activeForm !== targetForm) {
                console.log('🔄 Скрываем текущую форму с анимацией');
                activeForm.classList.add('sliding-out');
                
                setTimeout(() => {
                    activeForm.classList.remove('active', 'sliding-out');
                    activeForm.style.display = 'none';
                    console.log('✅ Текущая форма скрыта');
                    
                    // Показываем новую форму
                    if (targetForm) {
                        targetForm.style.display = 'block';
                        setTimeout(() => {
                            targetForm.classList.add('active');
                            console.log(`✅ Показали форму: ${targetTab}`);
                        }, 50);
                    }
                }, 300);
            } else if (targetForm) {
                // Если активной формы нет, показываем сразу
                authForms.forEach(form => {
                    form.classList.remove('active');
                    form.style.display = 'none';
                });
                
                targetForm.style.display = 'block';
                setTimeout(() => {
                    targetForm.classList.add('active');
                    console.log(`✅ Показали форму: ${targetTab}`);
                }, 50);
            } else {
                console.error(`❌ Не найдена форма: ${targetTab}`);
            }
        });
        
        // Добавляем эффекты наведения
        tab.addEventListener('mouseenter', function() {
            if (!this.classList.contains('active')) {
                this.style.background = 'rgba(255, 255, 255, 0.1)';
            }
        });
        
        tab.addEventListener('mouseleave', function() {
            if (!this.classList.contains('active')) {
                this.style.background = '';
            }
        });
    });
    
    // Обработчик формы входа
    loginForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        
        console.log('🔑 Попытка входа:', email);
        
        // Имитируем проверку данных
        if (email && password) {
            showAuthSuccess('🚀 Добро пожаловать! Вы успешно вошли в систему.');
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userName', email.split('@')[0]);
        }
    });
    
    // Валидация паролей в реальном времени
    const passwordInput = document.getElementById('registerPassword');
    const confirmPasswordInput = document.getElementById('registerPasswordConfirm');
    const passwordMatch = document.getElementById('passwordMatch');
    
    function validatePasswords() {
        const password = passwordInput.value;
        const confirmPassword = confirmPasswordInput.value;
        
        if (!confirmPassword) {
            passwordMatch.textContent = '';
            passwordMatch.className = 'password-match';
            return;
        }
        
        if (password === confirmPassword) {
            passwordMatch.textContent = '✅ Пароли совпадают';
            passwordMatch.className = 'password-match valid';
        } else {
            passwordMatch.textContent = '❌ Пароли не совпадают';
            passwordMatch.className = 'password-match invalid';
        }
    }
    
    passwordInput.addEventListener('input', validatePasswords);
    confirmPasswordInput.addEventListener('input', validatePasswords);
    
    // Обработчик формы регистрации
    registerForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;
        const confirmPassword = document.getElementById('registerPasswordConfirm').value;
        const agreeTerms = document.getElementById('agreeTerms').checked;
        
        console.log('👤 Попытка регистрации:', name, email);
        
        // Проверка согласия с условиями
        if (!agreeTerms) {
            showNotification('❌ Необходимо согласиться с условиями исследования!', 'error');
            return;
        }
        
        // Проверка длины пароля
        if (password.length < 6) {
            showNotification('❌ Пароль должен содержать минимум 6 символов!', 'error');
            return;
        }
        
        // Проверка совпадения паролей
        if (password !== confirmPassword) {
            showNotification('❌ Пароли не совпадают!', 'error');
            return;
        }
        
        // Все проверки пройдены
        if (name && email && password) {
            showAuthSuccess(`🚀 Добро пожаловать в экспедицию, ${name}! Ваш аккаунт исследователя создан.`);
            localStorage.setItem('userLoggedIn', 'true');
            localStorage.setItem('userName', name);
            localStorage.setItem('userEmail', email);
        }
    });
    
    // Кнопка демонстрации
    demoBtn.addEventListener('click', function() {
        console.log('👁️ Демо-режим');
        showAuthSuccess('👁️ Добро пожаловать в демо-режим! Исследуйте Антарктику.');
        localStorage.setItem('userLoggedIn', 'demo');
        localStorage.setItem('userName', 'Гость');
    });
    
    // Функция успешной авторизации
    function showAuthSuccess(message) {
        showNotification(message, 'success');
        
        setTimeout(() => {
            authModal.classList.add('hidden');
            console.log('✅ Авторизация завершена, скрываем модальное окно');
            
            // Обновляем навигацию (добавляем имя пользователя)
            updateNavigation();
        }, 2000);
    }
    
    // Обновление навигации
    function updateNavigation() {
        const userName = localStorage.getItem('userName');
        if (userName) {
            const navLogo = document.querySelector('.nav-logo span');
            navLogo.textContent = `Антарктика | ${userName}`;
            console.log(`👤 Приветствуем ${userName}`);
        }
    }
    
    // Проверяем, авторизован ли пользователь
    if (localStorage.getItem('userLoggedIn')) {
        console.log('🔑 Пользователь уже авторизован');
        authModal.classList.add('hidden');
        updateNavigation();
    } else {
        console.log('🔐 Показываем модальное окно авторизации');
    }
    
    // ЭКСТРЕННАЯ ФУНКЦИЯ ИСПРАВЛЕНИЯ РЕГИСТРАЦИИ
    window.forceFixRegistration = function() {
        console.log('⚡ ЭКСТРЕННОЕ ИСПРАВЛЕНИЕ РЕГИСТРАЦИИ!');
        
        // Принудительно скрываем все формы
        const allForms = document.querySelectorAll('.auth-form');
        allForms.forEach(form => {
            form.classList.remove('active');
            form.style.display = 'none';
        });
        
        // Показываем форму регистрации
        const regForm = document.getElementById('registerForm');
        if (regForm) {
            regForm.style.display = 'block';
            regForm.classList.add('active');
            console.log('✅ Форма регистрации принудительно показана');
        }
        
        // Обновляем кнопки
        const allTabs = document.querySelectorAll('.auth-tab');
        allTabs.forEach(tab => tab.classList.remove('active'));
        
        const regTab = document.querySelector('[data-tab="register"]');
        if (regTab) {
            regTab.classList.add('active');
            console.log('✅ Кнопка регистрации принудительно активирована');
        }
        
        alert('⚡ Экстренное исправление выполнено!\nФорма регистрации должна быть видна.');
    };
    
    // Добавляем команду в консоль
    console.log('⚙️ Для экстренного исправления введите: forceFixRegistration()');
    
    // Автоматическая проверка через 5 секунд
    setTimeout(() => {
        const regTab = document.querySelector('[data-tab="register"]');
        if (regTab && !regTab.classList.contains('active')) {
            console.warn('⚠️ Обнаружена проблема с кнопкой регистрации!');
            console.log('⚙️ Используйте forceFixRegistration() для исправления');
        }
    }, 5000);
    
    // Обработка отправки формы
    contactForm?.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const submitBtn = this.querySelector('.submit-btn');
        const originalText = submitBtn.querySelector('span').textContent;
        
        // Показываем состояние загрузки
        submitBtn.querySelector('span').textContent = 'Отправляем...';
        submitBtn.style.pointerEvents = 'none';
        submitBtn.style.opacity = '0.7';
        
        // Имитация отправки формы
        setTimeout(() => {
            // Показываем успешное сообщение
            showNotification('Сообщение успешно отправлено! Мы свяжемся с вами в ближайшее время.', 'success');
            
            // Сбрасываем форму
            this.reset();
            
            // Возвращаем кнопку в исходное состояние
            submitBtn.querySelector('span').textContent = originalText;
            submitBtn.style.pointerEvents = 'auto';
            submitBtn.style.opacity = '1';
            
        }, 2000);
    });
    
    // Функция показа уведомлений
    function showNotification(message, type = 'info') {
        // Создаем элемент уведомления
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <div class="notification-content">
                <i class="fas fa-${type === 'success' ? 'check-circle' : 'info-circle'}"></i>
                <span>${message}</span>
                <button class="notification-close">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        // Добавляем стили для уведомления
        if (!document.querySelector('#notification-styles')) {
            const styles = document.createElement('style');
            styles.id = 'notification-styles';
            styles.textContent = `
                .notification {
                    position: fixed;
                    top: 20px;
                    right: 20px;
                    z-index: 10000;
                    max-width: 400px;
                    background: white;
                    border-radius: 10px;
                    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
                    transform: translateX(100%);
                    transition: all 0.3s ease;
                    overflow: hidden;
                }
                
                .notification.show {
                    transform: translateX(0);
                }
                
                .notification-success {
                    border-left: 4px solid var(--success);
                }
                
                .notification-error {
                    border-left: 4px solid var(--error);
                }
                
                .notification-info {
                    border-left: 4px solid var(--primary-color);
                }
                
                .notification-content {
                    display: flex;
                    align-items: center;
                    gap: 1rem;
                    padding: 1rem 1.5rem;
                }
                
                .notification-content i:first-child {
                    color: var(--success);
                    font-size: 1.2rem;
                }
                
                .notification-error .notification-content i:first-child {
                    color: var(--error);
                }
                
                .notification-info .notification-content i:first-child {
                    color: var(--primary-color);
                }
                
                .notification-close {
                    background: none;
                    border: none;
                    color: var(--gray-medium);
                    cursor: pointer;
                    padding: 0.25rem;
                    margin-left: auto;
                    transition: color 0.3s ease;
                }
                
                .notification-close:hover {
                    color: var(--text-color);
                }
            `;
            document.head.appendChild(styles);
        }
        
        // Добавляем уведомление на страницу
        document.body.appendChild(notification);
        
        // Показываем уведомление
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        // Обработчик закрытия
        const closeBtn = notification.querySelector('.notification-close');
        closeBtn.addEventListener('click', () => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        });
        
        // Автоматическое скрытие через 5 секунд
        setTimeout(() => {
            if (notification.parentNode) {
                notification.classList.remove('show');
                setTimeout(() => {
                    if (notification.parentNode) {
                        document.body.removeChild(notification);
                    }
                }, 300);
            }
        }, 5000);
    }
    
    // Анимация появления элементов при прокрутке
    function animateOnScroll() {
        const elements = document.querySelectorAll('.about-card, .timeline-item, .gallery-item');
        const windowHeight = window.innerHeight;
        const scrollTop = window.pageYOffset;
        
        elements.forEach(element => {
            const elementTop = element.offsetTop;
            const elementHeight = element.offsetHeight;
            
            if (scrollTop + windowHeight > elementTop + elementHeight * 0.1) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
                element.style.transition = 'all 0.6s ease';
            }
        });
    }
    
    // Инициализация анимаций
    function initAnimations() {
        const elements = document.querySelectorAll('.about-card, .timeline-item, .gallery-item');
        
        elements.forEach(element => {
            element.style.opacity = '0';
            element.style.transform = 'translateY(30px)';
        });
        
        // Запускаем анимацию сразу для видимых элементов
        animateOnScroll();
    }
    
    // Эффект параллакса для hero секции
    function parallaxEffect() {
        const hero = document.querySelector('.hero');
        const scrolled = window.pageYOffset;
        const rate = scrolled * -0.5;
        
        if (hero && scrolled < hero.offsetHeight) {
            hero.style.transform = `translateY(${rate}px)`;
        }
    }
    
    // Анимация звезд
    function animateStars() {
        const stars = document.querySelectorAll('.star');
        
        stars.forEach((star, index) => {
            const delay = Math.random() * 3000;
            const duration = 2000 + Math.random() * 2000;
            
            star.style.animationDelay = `${delay}ms`;
            star.style.animationDuration = `${duration}ms`;
        });
    }
    
    // Обработчик изменения размера окна
    window.addEventListener('resize', function() {
        // Закрываем мобильное меню при изменении размера
        if (window.innerWidth > 768) {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
    
    // Обработчик для клавиатуры (доступность)
    document.addEventListener('keydown', function(e) {
        // Закрытие мобильного меню по Escape
        if (e.key === 'Escape' && navMenu?.classList.contains('active')) {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
    
    // Плавное появление элементов с использованием Intersection Observer
    function observeElements() {
        if ('IntersectionObserver' in window) {
            const observer = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-in');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                threshold: 0.1,
                rootMargin: '50px 0px'
            });
            
            const elementsToObserve = document.querySelectorAll('.about-card, .timeline-item, .gallery-item, .animal-card');
            elementsToObserve.forEach(el => {
                el.classList.add('animate-element');
                observer.observe(el);
            });
        }
    }
    
    // Инициализация всех функций
    initAnimations();
    animateStars();
    observeElements();
    
    // Добавляем стили для анимаций
    const animationStyles = document.createElement('style');
    animationStyles.textContent = `
        .animate-element {
            opacity: 0;
            transform: translateY(30px);
            transition: all 0.6s ease;
        }
        
        .animate-in {
            opacity: 1;
            transform: translateY(0);
        }
        
        .menu-open {
            overflow: hidden;
        }
        
        @media (max-width: 768px) {
            .menu-open .nav-menu {
                top: 70px !important;
            }
        }
    `;
    document.head.appendChild(animationStyles);
    
    // Улучшенный опыт навигации
    let ticking = false;
    
    function updateNavigation() {
        if (!ticking) {
            requestAnimationFrame(() => {
                parallaxEffect();
                ticking = false;
            });
            ticking = true;
        }
    }
    
    window.addEventListener('scroll', updateNavigation);
    
    console.log('🐧 Сайт об Антарктике загружен успешно!');
});
        <div class="app-category">${getCategoryLabel(app.category)}</div>
        
        <p class="app-description">${escapeHtml(app.description)}</p>
        
        <div class="app-stats">
            <div class="app-rating">
                <span class="stars">${stars}</span>
                <span>${app.rating.toFixed(1)}</span>
            </div>
            <div class="app-installs">${app.installs}</div>
        </div>
        
        <button class="install-btn" onclick="installApp(${app.id})">
            Install
        </button>
        
        ${app.recent ? '<div class="new-badge" style="position: absolute; top: 10px; right: 10px; background: #ff4757; color: white; padding: 2px 6px; border-radius: 3px; font-size: 0.7rem;">NEW</div>' : ''}
    `;
    
    // Add click handler for app details (could expand to show more info)
    card.addEventListener('click', (e) => {
        if (!e.target.classList.contains('install-btn')) {
            showAppDetails(app);
        }
    });
    
    return card;
}

function generateStars(rating) {
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 >= 0.5;
    let stars = '';
    
    for (let i = 0; i < fullStars; i++) {
        stars += '⭐';
    }
    
    if (hasHalfStar) {
        stars += '✨';
    }
    
    return stars || '⭐';
}

function formatInstallCount(count) {
    if (count >= 1000000000) {
        return (count / 1000000000).toFixed(1) + 'B+';
    } else if (count >= 1000000) {
        return (count / 1000000).toFixed(1) + 'M+';
    } else if (count >= 1000) {
        return (count / 1000).toFixed(1) + 'K+';
    }
    return count.toString();
}

function getCategoryLabel(category) {
    const labels = {
        games: '🎮 Games',
        productivity: '📊 Productivity',
        social: '💬 Social',
        entertainment: '🎬 Entertainment',
        education: '📚 Education',
        health: '💪 Health & Fitness',
        photo: '📸 Photo & Video',
        music: '🎵 Music',
        shopping: '🛒 Shopping',
        travel: '✈️ Travel',
        news: '📰 News',
        finance: '💰 Finance',
        utilities: '🔧 Utilities',
        lifestyle: '🏠 Lifestyle'
    };
    
    return labels[category] || category.charAt(0).toUpperCase() + category.slice(1);
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

function updateSectionTitle() {
    const titles = {
        all: 'All Applications',
        games: 'Games',
        productivity: 'Productivity Apps',
        social: 'Social Networks',
        entertainment: 'Entertainment',
        education: 'Educational Apps',
        health: 'Health & Fitness',
        photo: 'Photo & Video',
        music: 'Music & Audio',
        shopping: 'Shopping',
        travel: 'Travel & Local',
        news: 'News & Magazines',
        finance: 'Finance',
        utilities: 'Utilities',
        lifestyle: 'Lifestyle'
    };
    
    sectionTitle.textContent = titles[currentCategory] || 'Applications';
}

function updateAppsCount() {
    const count = filteredApps.length;
    const total = currentApps.length;
    
    if (searchQuery || currentCategory !== 'all') {
        appsCount.textContent = `${count} of ${total} apps`;
    } else {
        appsCount.textContent = `${count} apps`;
    }
}

function updateStats() {
    const totalApps = currentApps.length;
    const totalDownloads = currentApps.reduce((sum, app) => sum + app.installsNum, 0);
    
    totalAppsSpan.textContent = `${totalApps}+ Apps`;
    totalDownloadsSpan.textContent = formatInstallCount(totalDownloads) + ' Downloads';
}

function showLoading(show) {
    loadingDiv.style.display = show ? 'block' : 'none';
}

function showNoResults() {
    noResultsDiv.style.display = 'block';
}

// App interaction functions
function installApp(appId) {
    const app = currentApps.find(a => a.id === appId);
    if (app) {
        // Simulate install process
        const button = event.target;
        const originalText = button.textContent;
        
        button.textContent = 'Installing...';
        button.disabled = true;
        button.style.background = '#95a5a6';
        
        setTimeout(() => {
            button.textContent = 'Installed';
            button.style.background = '#27ae60';
            
            // Show success message
            showInstallMessage(app.name);
            
            // Reset after delay
            setTimeout(() => {
                button.textContent = originalText;
                button.disabled = false;
                button.style.background = '#667eea';
            }, 2000);
        }, 1500);
    }
}

function showAppDetails(app) {
    // Simple modal or alert for app details
    // In a real app, this would open a detailed view
    const details = `
App: ${app.name}
Developer: ${app.developer}
Category: ${getCategoryLabel(app.category)}
Rating: ${app.rating}/5.0
Downloads: ${app.installs}
Description: ${app.description}
    `;
    
    alert(details);
}

function showInstallMessage(appName) {
    // Create temporary success message
    const message = document.createElement('div');
    message.className = 'install-message';
    message.textContent = `${appName} installed successfully!`;
    message.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #27ae60;
        color: white;
        padding: 1rem;
        border-radius: 5px;
        z-index: 1000;
        box-shadow: 0 2px 10px rgba(0,0,0,0.1);
    `;
    
    document.body.appendChild(message);
    
    setTimeout(() => {
        message.remove();
    }, 3000);
}

// Utility functions for enhanced search
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Enhanced search with debouncing
const debouncedSearch = debounce(handleSearch, 300);

// Replace the original search event listener
if (searchInput) {
    searchInput.removeEventListener('input', handleSearch);
    searchInput.addEventListener('input', debouncedSearch);
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Focus search on Ctrl+F or Cmd+F
    if ((e.ctrlKey || e.metaKey) && e.key === 'f') {
        e.preventDefault();
        searchInput.focus();
    }
    
    // Clear search on Escape
    if (e.key === 'Escape' && document.activeElement === searchInput) {
        searchInput.value = '';
        searchQuery = '';
        filterAndRenderApps();
    }
});

// Add smooth scrolling and lazy loading for better performance
function addScrollEffects() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });
    
    // Observe app cards for fade-in effect
    const cards = document.querySelectorAll('.app-card');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(card);
    });
}

// Call scroll effects after rendering
function enhancedRenderAppCards() {
    const fragment = document.createDocumentFragment();
    
    filteredApps.forEach(app => {
        const appCard = createAppCard(app);
        fragment.appendChild(appCard);
    });
    
    appsGrid.appendChild(fragment);
    setTimeout(addScrollEffects, 100);
}

// Replace renderAppCards with enhanced version
renderAppCards = enhancedRenderAppCards;
