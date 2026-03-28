// src/components/Quiz/OnboardingQuiz.jsx - ПОВНИЙ КОД З ВИПРАВЛЕННЯМ ІМПОРТУ

import React, { useState, useMemo } from "react";

import { useNavigate } from "react-router-dom";
import { saveProfile } from "../../services/api"; // <<<< ВИПРАВЛЕНО: Імпорт saveProfile
// import { saveUser } from "../../services/api"; // <<<< СТАРИЙ, НЕПРАВИЛЬНИЙ ІМПОРТ


const TOTAL_STEPS = 9;


function OnboardingQuiz() {
    const navigate = useNavigate();

    const [step, setStep] = useState(1);

    const [form, setForm] = useState({
        name: "",
        age: "",
        gender: "",
        height: "",
        weight: "",
        goal: "",           // lose_weight | gain_muscle | keep_fit | tone
        targetWeight: "",
        activity: "",       // low | medium | high
        timeOfDay: "",      // morning | day | evening
        workoutsPerWeek: "" // 1-2 / 3-4 / 5+
    });

    const updateField = (field, value) => {
        setForm((prev) => ({ ...prev, [field]: value }));
    };

    // ---- BMI + час до цілі (логіка useMemo без змін) ----
    const { bmi, bmiLabel, kgToLose, weeksToGoal } = useMemo(() => {
        const h = Number(form.height);
        const w = Number(form.weight);
        const t = Number(form.targetWeight);

        let bmiVal = null;
        let bmiLabel = "";
        if (h > 0 && w > 0) {
            const meters = h / 100;
            bmiVal = w / (meters * meters);
            if (bmiVal < 18.5) bmiLabel = "Недостатня вага";
            else if (bmiVal < 25) bmiLabel = "Норма";
            else if (bmiVal < 30) bmiLabel = "Надлишкова вага";
            else bmiLabel = "Ожиріння";
        }

        let kgToLose = null;
        let weeksToGoal = null;

        if (form.goal === "lose_weight" && w > 0 && t > 0 && t < w) {
            kgToLose = +(w - t).toFixed(1);
            // орієнтовно 0.7 кг/тиждень
            weeksToGoal = Math.ceil(kgToLose / 0.7);
        }

        return {
            bmi: bmiVal ? +bmiVal.toFixed(1) : null,
            bmiLabel,
            kgToLose,
            weeksToGoal
        };
    }, [form]);

    // ---- Валідація кроків (логіка isStepValid без змін) ----
    const isStepValid = (currentStep) => {
        switch (currentStep) {
            case 1:
                return form.name.trim().length > 1;
            case 2:
                return !!form.age;
            case 3:
                return !!form.gender;
            case 4:
                return Number(form.height) > 0;
            case 5:
                return Number(form.weight) > 0;
            case 6:
                return !!form.goal;
            case 7:
                if (form.goal === "lose_weight") {
                    const w = Number(form.weight);
                    const t = Number(form.targetWeight);
                    return t > 0 && t < w;
                }
                return true;
            case 8:
                return (
                    !!form.activity &&
                    !!form.timeOfDay &&
                    !!form.workoutsPerWeek
                );
            default:
                return true;
        }
    };

    const handleNext = () => {
        if (step < TOTAL_STEPS && isStepValid(step)) {
            setStep((s) => s + 1);
        }
    };

    const handlePrev = () => {
        if (step > 1) setStep((s) => s - 1);
    };

    const handleFinish = async () => {
        // формуємо payload для бекенда
        const storedUser = JSON.parse(localStorage.getItem("userData")) || {}; // Отримуємо ID

        const payload = {
            // Обов'язково додаємо ID для бекенду (для маршруту /profile/save)
            id: storedUser.id,
            name: form.name,
            age: form.age ? Number(form.age) : null,
            gender: form.gender || null,
            height: form.height ? Number(form.height) : null,
            weight: form.weight ? Number(form.weight) : null,
            goal: form.goal || null,
            targetWeight:
                form.goal === "lose_weight" && form.targetWeight
                    ? Number(form.targetWeight)
                    : null,
            activity: form.activity || null,
            timeOfDay: form.timeOfDay || null,
            workoutsPerWeek: form.workoutsPerWeek || null,
            bmi,
            bmiLabel,
            kgToLose,
            weeksToGoal
        };

        try {
            // !!! ВИПРАВЛЕНО: Виклик saveProfile !!!
            await saveProfile(payload);

        } catch (err) {
            console.error("Помилка збереження профілю:", err);
            // Ігноруємо помилку, щоб користувач міг продовжити (або показуємо повідомлення)
        }

        // 1. Зберігаємо локально всі дані квізу
        localStorage.setItem("quizProfile", JSON.stringify(payload));
        localStorage.setItem("quizCompleted", "true");
        localStorage.removeItem("justRegistered");

        // 2. Оновлюємо userData (зберігаючи старі дані авторизації та об'єднуючи нові)
        if (storedUser.id) {
            const updatedUserData = { ...storedUser, ...payload };
            localStorage.setItem("userData", JSON.stringify(updatedUserData));
        }

        navigate("/home");
    };

    const progress = (step / TOTAL_STEPS) * 100;

    // ---- Рендер кроків (без змін) ----
    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <>
                        <h2 className="quiz-title">Познайомимось 👋</h2>
                        <p className="quiz-subtitle">
                            Як до вас звертатися в FitTogether?
                        </p>
                        <div className="quiz-field">
                            <label>Ваше ім’я</label>
                            <input
                                type="text"
                                placeholder="Наприклад, Кіра"
                                value={form.name}
                                onChange={(e) =>
                                    updateField("name", e.target.value)
                                }
                            />
                        </div>
                    </>
                );
            case 2:
                return (
                    <>
                        <h2 className="quiz-title">Скільки вам років?</h2>
                        <p className="quiz-subtitle">
                            Це допоможе точніше підбирати навантаження.
                        </p>
                        <div className="quiz-field">
                            <label>Вік</label>
                            <input
                                type="number"
                                min="10"
                                max="90"
                                placeholder="18"
                                value={form.age}
                                onChange={(e) =>
                                    updateField("age", e.target.value)
                                }
                            />
                        </div>
                    </>
                );
            case 3:
                return (
                    <>
                        <h2 className="quiz-title">Ваша стать</h2>
                        <p className="quiz-subtitle">
                            Щоб коректніше оцінити навантаження та прогрес.
                        </p>
                        <div className="quiz-options-grid">
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.gender === "male" ? "active" : ""
                                }`}
                                onClick={() => updateField("gender", "male")}
                            >
                                <span className="quiz-option-emoji">🧑‍🦱</span>
                                <span>Чоловік</span>
                            </button>
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.gender === "female" ? "active" : ""
                                }`}
                                onClick={() => updateField("gender", "female")}
                            >
                                <span className="quiz-option-emoji">👩</span>
                                <span>Жінка</span>
                            </button>
                        </div>
                    </>
                );
            case 4:
                return (
                    <>
                        <h2 className="quiz-title">Ваш зріст</h2>
                        <p className="quiz-subtitle">
                            Потрібно для розрахунку індексу маси тіла.
                        </p>
                        <div className="quiz-field">
                            <label>Зріст (см)</label>
                            <input
                                type="number"
                                min="120"
                                max="230"
                                placeholder="165"
                                value={form.height}
                                onChange={(e) =>
                                    updateField("height", e.target.value)
                                }
                            />
                        </div>
                    </>
                );
            case 5:
                return (
                    <>
                        <h2 className="quiz-title">Ваша вага</h2>
                        <p className="quiz-subtitle">
                            Дані зберігаються лише для вас.
                        </p>
                        <div className="quiz-field">
                            <label>Вага (кг)</label>
                            <input
                                type="number"
                                min="35"
                                max="250"
                                placeholder="60"
                                value={form.weight}
                                onChange={(e) =>
                                    updateField("weight", e.target.value)
                                }
                            />
                        </div>
                    </>
                );
            case 6:
                return (
                    <>
                        <h2 className="quiz-title">Ваша головна ціль 🌱</h2>
                        <p className="quiz-subtitle">
                            Що для вас зараз найважливіше?
                        </p>
                        <div className="quiz-options-grid">
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.goal === "lose_weight" ? "active" : ""
                                }`}
                                onClick={() =>
                                    updateField("goal", "lose_weight")
                                }
                            >
                                <span className="quiz-option-emoji">🔥</span>
                                <span>Схуднути</span>
                            </button>
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.goal === "gain_muscle" ? "active" : ""
                                }`}
                                onClick={() =>
                                    updateField("goal", "gain_muscle")
                                }
                            >
                                <span className="quiz-option-emoji">💪</span>
                                <span>Набрати м’язи</span>
                            </button>
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.goal === "keep_fit" ? "active" : ""
                                }`}
                                onClick={() =>
                                    updateField("goal", "keep_fit")
                                }
                            >
                                <span className="quiz-option-emoji">✨</span>
                                <span>Підтримувати форму</span>
                            </button>
                            <button
                                type="button"
                                className={`quiz-option ${
                                    form.goal === "tone" ? "active" : ""
                                }`}
                                onClick={() => updateField("goal", "tone")}
                            >
                                <span className="quiz-option-emoji">🌿</span>
                                <span>Тонус та енергія</span>
                            </button>
                        </div>
                    </>
                );
            case 7:
                return (
                    <>
                        {form.goal === "lose_weight" ? (
                            <>
                                <h2 className="quiz-title">
                                    Бажана вага 🎯
                                </h2>
                                <p className="quiz-subtitle">
                                    До якої ваги ви хотіли б прийти?
                                </p>
                                <div className="quiz-field">
                                    <label>Цільова вага (кг)</label>
                                    <input
                                        type="number"
                                        min="30"
                                        max={Number(form.weight) || 250}
                                        placeholder="Наприклад, 54"
                                        value={form.targetWeight}
                                        onChange={(e) =>
                                            updateField(
                                                "targetWeight",
                                                e.target.value
                                            )
                                        }
                                    />
                                </div>
                                {kgToLose && weeksToGoal && (
                                    <div className="quiz-info-card">
                                        <p>
                                            Вам потрібно скинути приблизно{" "}
                                            <strong>{kgToLose} кг</strong>.
                                        </p>
                                        <p>
                                            Реалістичний термін — близько{" "}
                                            <strong>{weeksToGoal} тижнів</strong>{" "}
                                            при стабільній роботі.
                                        </p>
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <h2 className="quiz-title">
                                    Чудова ціль ✨
                                </h2>
                                <p className="quiz-subtitle">
                                    Тепер кілька питань про ваш стиль життя,
                                    щоб підібрати комфортний темп.
                                </p>
                                <div className="quiz-info-card">
                                    <p>
                                        Не потрібно ідеально відповідати — ми
                                        створимо план, який підлаштується під
                                        вас.
                                    </p>
                                </div>
                            </>
                        )}
                    </>
                );
            case 8:
                return (
                    <>
                        <h2 className="quiz-title">
                            Ваш звичний ритм життя ⏰
                        </h2>
                        <p className="quiz-subtitle">
                            Так ми зможемо підібрати зручний графік.
                        </p>

                        <div className="quiz-field-group">
                            <p className="quiz-label-inside">
                                Рівень активності
                            </p>
                            <div className="quiz-options-grid">
                                <button
                                    type="button"
                                    className={`quiz-option ${
                                        form.activity === "low" ? "active" : ""
                                    }`}
                                    onClick={() =>
                                        updateField("activity", "low")
                                    }
                                >
                                    <span className="quiz-option-emoji">💺</span>
                                    <span>Мало рухаюсь</span>
                                </button>
                                <button
                                    type="button"
                                    className={`quiz-option ${
                                        form.activity === "medium"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        updateField("activity", "medium")
                                    }
                                >
                                    <span className="quiz-option-emoji">
                                        🚶‍♀️
                                    </span>
                                    <span>Іноді активна</span>
                                </button>
                                <button
                                    type="button"
                                    className={`quiz-option ${
                                        form.activity === "high"
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        updateField("activity", "high")
                                    }
                                >
                                    <span className="quiz-option-emoji">🏃</span>
                                    <span>Дуже активна</span>
                                </button>
                            </div>
                        </div>

                        <div className="quiz-field-group dual">
                            <div className="quiz-field">
                                <label>Коли зручніше тренуватись?</label>
                                <select
                                    value={form.timeOfDay}
                                    onChange={(e) =>
                                        updateField("timeOfDay", e.target.value)
                                    }
                                >
                                    <option value="">Обрати...</option>
                                    <option value="morning">Ранок</option>
                                    <option value="day">День</option>
                                    <option value="evening">Вечір</option>
                                </select>
                            </div>
                            <div className="quiz-field">
                                <label>Скільки разів на тиждень?</label>
                                <select
                                    value={form.workoutsPerWeek}
                                    onChange={(e) =>
                                        updateField(
                                            "workoutsPerWeek",
                                            e.target.value
                                        )
                                    }
                                >
                                    <option value="">Обрати...</option>
                                    <option value="1-2">1–2 рази</option>
                                    <option value="3-4">3–4 рази</option>
                                    <option value="5+">5+ разів</option>
                                </select>
                            </div>
                        </div>
                    </>
                );
            case 9:
            default:
                return (
                    <>
                        <h2 className="quiz-title">
                            {form.name || "Готово"}, ваш міні-звіт 💚
                        </h2>
                        <p className="quiz-subtitle">
                            На основі відповідей ми підготували стартові
                            налаштування.
                        </p>

                        <div className="quiz-summary-grid">
                            <div className="quiz-summary-card">
                                <span className="summary-label">
                                    ІМТ
                                </span>
                                <p className="quiz-summary-main">
                                    {bmi ?
                                        bmi : "—"}
                                </p>
                                <p className="quiz-summary-sub">
                                    {bmiLabel
                                        || "Потрібно більше даних"}
                                </p>
                            </div>

                            <div className="quiz-summary-card">
                                <span className="summary-label">
                                    Ціль
                                </span>
                                <p className="quiz-summary-main">
                                    {form.goal === "lose_weight" &&
                                        "Схуднення"}
                                    {form.goal === "gain_muscle" &&
                                        "Набір м’язів"}
                                    {form.goal === "keep_fit" &&
                                        "Підтримка форми"}
                                    {form.goal === "tone" &&
                                        "Тонус та енергія"}
                                    {!form.goal
                                        && "Не вказано"}
                                </p>
                                {kgToLose
                                    && weeksToGoal && (
                                        <p className="quiz-summary-sub">
                                            -{kgToLose}кг ≈ {weeksToGoal} тижнів
                                        </p>
                                    )}
                            </div>

                            <div className="quiz-summary-card wide">
                                <span className="summary-label">
                                    Рекомендація
                                </span>
                                <p className="quiz-summary-sub">
                                    Почнемо з м’якого старту під ваш графік.
                                    Поступові зміни працюють
                                    краще за жорсткі
                                    дієти. Ви завжди зможете коригувати план у
                                    FitTogether.
                                </p>
                            </div>
                        </div>
                    </>
                );
        }
    };

    return (
        <div className="quiz-wrapper">
            <div className="quiz-card">
                <div className="quiz-header">
                    <p className="quiz-step-text">
                        Крок {step}з {TOTAL_STEPS}
                    </p>
                    <div className="quiz-progress-bar">
                        <div
                            className="quiz-progress-fill"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                </div>

                <div className="quiz-content">{renderStep()}</div>

                <div className="quiz-footer">
                    <button
                        type="button"
                        className="quiz-btn secondary"
                        onClick={handlePrev}
                        disabled={step === 1}
                    >
                        Назад
                    </button>

                    {step < TOTAL_STEPS
                        && (
                            <button
                                type="button"
                                className="quiz-btn primary"
                                onClick={handleNext}
                                disabled={!isStepValid(step)}
                            >
                                Далі
                            </button>
                        )}

                    {step === TOTAL_STEPS
                        && (
                            <button
                                type="button"
                                className="quiz-btn primary"
                                onClick={handleFinish}
                            >
                                Завершити опитування
                            </button>
                        )}
                </div>
            </div>
        </div>
    );

}


export default OnboardingQuiz;