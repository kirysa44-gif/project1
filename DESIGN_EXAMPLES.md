# Приклади дизайну компонентів

## 🎨 Кольорова схема

Проєкт використовує наступну кольорову палітру:

```css
:root {
    --bg-main: #f5eee7;        /* Основний фон */
    --bg-soft: #f1e5da;        /* М'який фон */
    --card-bg: #ffffff;        /* Фон карток */
    --accent: #2f6f64;         /* Основний акцент */
    --accent-soft: #91a892;    /* М'який акцент */
    --accent-dark: #0f2b2a;    /* Темний акцент */
    --text-main: #25322e;      /* Основний текст */
    --text-muted: #6b7a74;     /* Приглушений текст */
    --danger: #e0564a;         /* Помилки */
}
```

## 📦 Основні компоненти

### 1. Картка тренування (WorkoutCard)

**Особливості:**
- Скляний ефект (glassmorphism)
- Модальне вікно для відео
- Плавні анімації при наведенні
- Адаптивний дизайн

**Приклад використання:**
```jsx
<WorkoutCard
    workout={workout}
    onAddToPlan={handleAddToPlan}
    onReplace={handleReplace}
/>
```

**Стилі:**
```css
.workout-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    border-radius: 18px;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    transition: all 0.3s ease;
}

.workout-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}
```

### 2. Бейдж досягнення (Badge)

**Особливості:**
- Візуальне розрізнення заблокованих/розблокованих
- Анімація пульсації для активних
- Іконки та опис

**Приклад використання:**
```jsx
<Badge badge={{
    id: 1,
    title: "Перший крок",
    description: "Зареєструвався та заповнив профіль.",
    icon: "🌱",
    unlocked: true
}} />
```

**Стилі:**
```css
.badge-card.unlocked {
    border: 2px solid #2ba97a;
    background: rgba(255, 255, 255, 0.85);
}

.badge-card.locked {
    opacity: 0.6;
    filter: grayscale(0.5);
}
```

### 3. Елемент плану (PlanItem)

**Особливості:**
- Інтерактивний чекбокс
- Анімація виконання
- Візуальна індикація стану

**Приклад використання:**
```jsx
<PlanItem
    day="Понеділок"
    workout="Груди + Кардіо"
    completed={false}
    week={1}
/>
```

**Стилі:**
```css
.plan-item-checkbox.checked {
    background: #2ba97a;
    border-color: #2ba97a;
    box-shadow: 0 4px 12px rgba(43, 169, 122, 0.4);
}
```

### 4. Прогрес-чарт (ProgressChart)

**Особливості:**
- Анімований прогрес-бар
- Візуалізація тижня
- Статистика користувача

**Приклад використання:**
```jsx
<ProgressChart user={user} />
```

**Стилі:**
```css
.progress-bar-fill {
    background: linear-gradient(90deg, #2f6f64, #4aa880);
    transition: width 1s ease-out;
    box-shadow: 0 2px 8px rgba(43, 169, 122, 0.4);
}
```

### 5. Модальне вікно

**Особливості:**
- Плавна анімація появи
- Backdrop blur ефект
- Закриття по кліку поза вікном

**Приклад використання:**
```jsx
{showModal && (
    <div className="workout-modal-overlay" onClick={() => setShowModal(false)}>
        <div className="workout-modal" onClick={(e) => e.stopPropagation()}>
            {/* Контент */}
        </div>
    </div>
)}
```

**Стилі:**
```css
.workout-modal-overlay {
    position: fixed;
    background: rgba(0, 0, 0, 0.7);
    backdrop-filter: blur(5px);
    animation: fadeIn 0.3s ease-out;
}

.workout-modal {
    animation: slideUp 0.3s ease-out;
}
```

## 🎭 Анімації

### Глобальні анімації

```css
@keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
}

@keyframes fadeInUp {
    from {
        opacity: 0;
        transform: translateY(20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes slideDown {
    from {
        opacity: 0;
        transform: translateY(-20px);
    }
    to {
        opacity: 1;
        transform: translateY(0);
    }
}

@keyframes pulse {
    0%, 100% { transform: scale(1); }
    50% { transform: scale(1.05); }
}
```

### Використання анімацій

```css
.component {
    animation: fadeInUp 0.7s ease-out;
}

.component:hover {
    transform: translateY(-5px);
    transition: all 0.3s ease;
}
```

## 📱 Адаптивність

### Медіа-запити

```css
/* Планшети */
@media (max-width: 768px) {
    .workouts-list {
        grid-template-columns: 1fr;
    }
    
    .workouts-filters {
        flex-direction: column;
    }
}

/* Мобільні */
@media (max-width: 600px) {
    .workouts-page {
        padding: 1rem;
    }
    
    .workouts-title {
        font-size: 2rem;
    }
}
```

## 🎨 Скляний ефект (Glassmorphism)

```css
.glass-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.3);
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
}
```

## 🔘 Кнопки

### Основна кнопка
```css
.btn-primary {
    background: linear-gradient(135deg, #2f6f64, #4aa880);
    color: white;
    padding: 0.9rem 1.5rem;
    border-radius: 999px;
    border: none;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
    box-shadow: 0 4px 12px rgba(47, 111, 100, 0.3);
}

.btn-primary:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 16px rgba(47, 111, 100, 0.4);
}
```

### Вторинна кнопка
```css
.btn-secondary {
    background: rgba(255, 255, 255, 0.9);
    color: #2f6f64;
    border: 2px solid #e4ece7;
    padding: 0.9rem 1.5rem;
    border-radius: 999px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s ease;
}

.btn-secondary:hover {
    border-color: #2ba97a;
    background: rgba(43, 169, 122, 0.1);
}
```

## 📊 Статистичні картки

```css
.stat-card {
    background: rgba(255, 255, 255, 0.7);
    backdrop-filter: blur(10px);
    padding: 1.5rem;
    border-radius: 18px;
    text-align: center;
    box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    transition: transform 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.18);
}

.stat-value {
    font-size: 2.5rem;
    font-weight: 700;
    color: #2ba97a;
}
```

## 🎯 Інтерактивні елементи

### Чекбокс
```css
.checkbox {
    width: 40px;
    height: 40px;
    border-radius: 50%;
    border: 3px solid #e4ece7;
    background: rgba(255, 255, 255, 0.9);
    cursor: pointer;
    transition: all 0.3s ease;
}

.checkbox.checked {
    background: #2ba97a;
    border-color: #2ba97a;
    box-shadow: 0 4px 12px rgba(43, 169, 122, 0.4);
}
```

### Поле вводу
```css
.input-field {
    padding: 0.75rem 1rem;
    border-radius: 12px;
    border: 2px solid #e4ece7;
    background: rgba(255, 255, 255, 0.9);
    transition: all 0.25s ease;
}

.input-field:focus {
    border-color: #2ba97a;
    background: #ffffff;
    box-shadow: 0 0 0 3px rgba(43, 169, 122, 0.15);
    outline: none;
}
```

---

**Примітка**: Всі компоненти використовують консистентну кольорову схему та анімації для створення єдиного стилю по всьому проєкту.

