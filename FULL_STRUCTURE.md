# Повна структура фітнес-додатку FitTogether

## 📋 Огляд

Створено повноцінну структуру фітнес-додатку з багатьма функціональними модулями, включаючи навігацію, харчування, прогрес, гейміфікацію та налаштування.

## 🎯 Створені компоненти та модулі

### 1. Головна навігація (TopNav)

**Файл:** `src/components/Layout/TopNav.jsx`

- Три головні сторінки в верхньому меню:
  - 🏠 Головна
  - 🏋️‍♂️ Тренування
  - 📅 Календар прогресу
- Адаптивний дизайн
- Активні посилання з підсвіткою

### 2. Бокове меню (Sidebar)

**Файл:** `src/components/Layout/Sidebar.jsx`

- Вертикальна прокрутка (`overflow-y: auto`)
- Всі пункти меню:
  - 🏠 Головна
  - 🏋️‍♂️ Тренування
  - 📅 Календар прогресу
  - 🍽️ Мій раціон
  - 💧 Вода
  - 📋 Плани харчування
  - 🧮 Калорійний калькулятор
  - 🥗 Рекомендовані рецепти
  - 🍳 Генератор рецептів по інгредієнтах
  - 🧘 Відновлення
  - 🔔 Нагадування
  - 📈 Аналітика
  - 🧠 Оцінка ефективності тренування
  - 🎮 Аватар і XP
  - 👨‍👩‍👧‍👦 Сімейний / Командний режим
  - 🕒 Тренування за 7 хвилин
  - 🎁 Щоденна нагорода
  - ⚙️ Налаштування

### 3. Генератор рецептів по інгредієнтах

**Файли:**
- `src/components/Nutrition/RecipeGenerator.jsx`
- `src/pages/RecipeGeneratorPage.jsx`
- `src/data/recipes.js`

**Функціонал:**
- Введення інгредієнтів вручну або вибір зі списку
- Пошук рецептів за інгредієнтами
- Фільтри:
  - Без глютену
  - Без лактози
  - Веганські страви
- Відображення рецептів з:
  - Назвою, описом, фото
  - Калоріями, БЖВ
  - Категорією (сніданок, обід, вечеря)
  - Часом приготування

### 4. Оцінка ефективності тренування

**Файли:**
- `src/components/Progress/WorkoutEfficiency.jsx`
- `src/pages/WorkoutEfficiencyPage.jsx`

**Функціонал:**
- Модальне вікно після тренування
- Оцінка 1-5 зірок
- Рівень втоми (слайдер 1-5)
- Настрій (емодзі)
- Коментар
- Історія оцінок
- Персоналізовані рекомендації на основі оцінок

### 5. Сімейний / Командний режим

**Файли:**
- `src/components/Gamification/FamilyGroup.jsx`
- `src/pages/FamilyModePage.jsx`
- `src/services/family.js`

**Функціонал:**
- Створення групи
- Приєднання до групи по коду
- Відображення прогресу кожного учасника
- Реакції на досягнення (лайк, вогонь, оплески)
- Командна статистика
- Рівні, XP, серії днів учасників

### 6. Фітнес-аватар і система XP

**Файли:**
- `src/components/Gamification/XpProgress.jsx`
- `src/components/Gamification/AvatarView.jsx`
- `src/pages/AvatarXpPage.jsx`
- `src/services/xp.js`

**Функціонал:**
- Персональний аватар
- Система XP:
  - Тренування: +20 XP
  - Пити воду: +10 XP
  - Харчування: +5 XP
  - Досягнення: +50 XP
  - Щоденна нагорода: +15 XP
  - Тренування за 7 хв: +15 XP
- Рівні та прогрес до наступного рівня
- Розблоковування аватарів:
  - Базовий (рівень 1)
  - Воїн (рівень 5)
  - Чемпіон (рівень 10)
  - Майстер (рівень 20)
  - Легенда (рівень 50)
- Титули за рівнями

### 7. Тренування за 7 хвилин

**Файли:**
- `src/pages/SevenMinuteWorkoutPage.jsx`
- `src/data/sevenMinuteWorkouts.js`

**Функціонал:**
- Категорії:
  - 💪 Кардіо
  - 🧘 Розтяжка
  - 🔥 Зарядка
- Таймер для кожної вправи
- Відображення поточного вправи
- Прогрес тренування
- Автоматичний перехід між вправами
- Нарахування XP після завершення

### 8. Щоденна нагорода

**Файли:**
- `src/components/Gamification/DailyRewardModal.jsx`
- `src/pages/DailyRewardPage.jsx`
- `src/services/dailyReward.js`

**Функціонал:**
- Модальне вікно при вході (якщо нагорода не отримана)
- Типи нагород:
  - XP (10-60)
  - Мотиваційна цитата
  - Рецепт
  - Бейдж
- Історія нагород (останні 30 днів)
- Автоматичне нарахування XP при отриманні

### 9. Налаштування

**Файли:**
- `src/pages/SettingsPage.jsx`
- `src/services/i18n.js`

**Функціонал:**
- 🌐 Локалізація:
  - Українська
  - Англійська
  - Польська
  - Збереження в localStorage
- 🎨 Перемикач теми:
  - Світла тема
  - Темна тема
- 🔔 Push-нагадування:
  - Увімкнути/вимкнути
  - Частота (1-4 години)
  - Стиль (стандартний/мотиваційний)
- 🔐 Управління акаунтом:
  - Змінити пароль
  - Вийти з акаунта
- 📱 Повідомлення:
  - Email сповіщення
  - Push-сповіщення

### 10. Рекомендовані рецепти

**Файли:**
- `src/pages/RecommendedRecipesPage.jsx`

**Функціонал:**
- Рецепти, підібрані під ціль користувача
- Відображення з фото, калоріями, БЖВ
- Фільтри за категоріями

### 11. Відновлення

**Файли:**
- `src/pages/RecoveryPage.jsx`

**Функціонал:**
- 6 типів активностей відновлення:
  - Медитація
  - Розтяжка
  - Йога
  - Прогулянка
  - Масаж
  - Дихальні вправи
- Опис, тривалість, переваги
- Модальні вікна з деталями

### 12. Аналітика

**Файли:**
- `src/pages/ProgressAnalyticsPage.jsx`

**Функціонал:**
- Статистика за тиждень/місяць
- Графіки активності
- Кількість тренувань
- Днів відновлення
- Середня вода

## 📁 Структура файлів

```
src/
├── components/
│   ├── Layout/
│   │   ├── TopNav.jsx
│   │   ├── Sidebar.jsx
│   │   └── DashboardLayout.jsx
│   ├── Nutrition/
│   │   └── RecipeGenerator.jsx
│   ├── Progress/
│   │   └── WorkoutEfficiency.jsx
│   └── Gamification/
│       ├── XpProgress.jsx
│       ├── AvatarView.jsx
│       ├── DailyRewardModal.jsx
│       └── FamilyGroup.jsx
├── pages/
│   ├── RecipeGeneratorPage.jsx
│   ├── RecommendedRecipesPage.jsx
│   ├── WorkoutEfficiencyPage.jsx
│   ├── AvatarXpPage.jsx
│   ├── FamilyModePage.jsx
│   ├── DailyRewardPage.jsx
│   ├── SevenMinuteWorkoutPage.jsx
│   ├── RecoveryPage.jsx
│   ├── SettingsPage.jsx
│   └── ProgressAnalyticsPage.jsx
├── services/
│   ├── xp.js
│   ├── dailyReward.js
│   ├── family.js
│   ├── i18n.js
│   └── progress.js (оновлено)
├── data/
│   ├── recipes.js
│   └── sevenMinuteWorkouts.js
└── styles/
    ├── topnav.css
    ├── gamification.css
    ├── settings.css
    ├── workouts.css
    └── progress.css (оновлено)
```

## 🎨 Стилі та дизайн

- **TailwindCSS-подібний підхід** з кастомними класами
- **Повна адаптивність** (мобілка + десктоп)
- **Плавні анімації** та переходи
- **Темна/світла тема** (налаштовується)
- **Скляний ефект** (glassmorphism)
- **Кольорова палітра:**
  - Основний: #2f6f64, #4aa880
  - Текст: #1b3a2f, #6b7a74
  - Фон: #f6f1e9, #efe7dd

## 💾 Зберігання даних

Всі дані зберігаються в `localStorage`:

- `userData` - дані користувача (XP, рівень, аватар)
- `activity_YYYY-MM-DD` - дані активності
- `water_YYYY-MM-DD` - дані води
- `family_groups` - групи
- `dailyReward_lastClaim` - остання нагорода
- `dailyReward_history` - історія нагород
- `workout_efficiency_history` - історія оцінок
- `notification_settings` - налаштування сповіщень
- `app_language` - мова інтерфейсу
- `app_theme` - тема

## 🔗 Маршрути

Додані маршрути в `App.jsx`:

- `/nutrition/recipes` - Рекомендовані рецепти
- `/nutrition/recipe-generator` - Генератор рецептів
- `/progress/recovery` - Відновлення
- `/progress/workout-efficiency` - Оцінка ефективності
- `/progress/analytics` - Аналітика
- `/gamification/avatar` - Аватар і XP
- `/gamification/family` - Сімейний режим
- `/gamification/daily-reward` - Щоденна нагорода
- `/workouts/7min` - Тренування за 7 хвилин
- `/settings` - Налаштування

## 🚀 Готовність до API

Всі сервіси підготовлені для інтеграції з backend API:

- Функції зберігання/отримання даних можна легко замінити на API виклики
- Структура даних уніфікована
- Обробка помилок готова

## 📝 Приклади використання

### Додавання XP
```javascript
import { addXp } from "./services/xp";
const result = addXp(20, "Тренування");
if (result.levelUp) {
    // Показати сповіщення про новий рівень
}
```

### Отримання щоденної нагороди
```javascript
import { hasClaimedToday, generateDailyReward, claimDailyReward } from "./services/dailyReward";
if (!hasClaimedToday()) {
    const reward = generateDailyReward();
    claimDailyReward(reward);
}
```

### Створення сімейної групи
```javascript
import { createFamilyGroup } from "./services/family";
const group = createFamilyGroup("Моя сім'я");
console.log(group.code); // Код для приєднання
```

## 🎯 Майбутні покращення

1. Реальні push-сповіщення через браузер API
2. Інтеграція з backend API
3. Експорт даних
4. Соціальні функції (поділитися досягненнями)
5. Кастомні досягнення
6. Інтеграція з календарем пристрою
7. Синхронізація між пристроями

---

**Вся структура готова до використання!** 🎉

