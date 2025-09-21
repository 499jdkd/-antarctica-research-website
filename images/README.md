# 📸 Папка для изображений

Эта папка предназначена для хранения изображений сайта об Антарктике.

## 🗂 Рекомендуемая структура:

```
images/
├── animals/
│   ├── penguins/
│   ├── seals/
│   └── whales/
├── landscapes/
│   ├── icebergs/
│   ├── aurora/
│   └── mountains/
├── research/
│   ├── stations/
│   └── equipment/
└── gallery/
    ├── thumbnails/
    └── full-size/
```

## 🎯 Как использовать изображения:

### 1. Для секции животных:
Замените CSS-фоны в `styles.css` на реальные изображения:

```css
.penguin-bg {
    background-image: url('../images/animals/penguins/emperor-penguin.jpg');
    background-size: cover;
    background-position: center;
}
```

### 2. Для галереи:
Обновите HTML в `gallery.html`:

```html
<div class="photo-placeholder">
    <img src="images/gallery/iceberg-sunset.jpg" alt="Айсберг на закате">
</div>
```

### 3. Для hero-секции:
Добавьте фоновое изображение:

```css
.hero {
    background-image: 
        linear-gradient(rgba(15, 20, 25, 0.7), rgba(26, 54, 93, 0.8)),
        url('../images/landscapes/antarctica-panorama.jpg');
    background-size: cover;
    background-position: center;
}
```

## 🖼 Рекомендуемые размеры:

- **Hero фон**: 1920x1080px или выше
- **Карточки животных**: 600x400px
- **Галерея thumbnails**: 400x300px
- **Галерея full-size**: 1200x800px
- **Иконки**: 64x64px (PNG с прозрачностью)

## 📱 Форматы:

- **Фотографии**: JPG (сжатие 80-90%)
- **Иллюстрации**: PNG (с прозрачностью если нужно)
- **Иконки**: SVG (предпочтительно) или PNG
- **Фоны**: WebP (современные браузеры) + JPG (fallback)

## 🔧 Оптимизация:

1. Используйте современные форматы (WebP, AVIF)
2. Сжимайте изображения перед загрузкой
3. Создавайте responsive версии для разных экранов
4. Добавляйте alt-теги для доступности

## 💡 Источники качественных изображений:

- **Unsplash.com** - бесплатные высококачественные фото
- **Pixabay.com** - бесплатные изображения
- **NASA Image Gallery** - официальные фото Антарктики
- **National Geographic** - профессиональные фотографии

## 🎨 Текущий дизайн:

В данный момент сайт использует CSS-изображения с эмодзи и анимированными паттернами:
- 🐧 Пингвины с эффектом снегопада  
- 🦭 Тюлени с геометрическими паттернами
- 🐋 Киты с волновыми эффектами
- 🏔️ Градиентные фоны для галереи

Эти CSS-эффекты можно оставить как fallback или полностью заменить на реальные изображения.