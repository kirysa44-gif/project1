// src/data/workouts.js
export const workouts = [
    {
        id: 1,
        title: "Присідання з вагою (Сила)",
        category: "Сила",
        duration: "10 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/h2aBPh_2eEo",
        description: "Тренує ноги та сідниці. 3 підходи по 12 повторів. Від FitnessBlender.",
        alternatives: [2, 3],
        points: 10
    },
    {
        id: 2,
        title: "Віджимання від підлоги (Сила)",
        category: "Сила",
        duration: "8 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/9jAyRP0bqKA",
        description: "Грудні м'язи, трицепси. 3×10. Від HASfit.",
        alternatives: [1],
        points: 8
    },
    {
        id: 3,
        title: "Планка (Сила)",
        category: "Сила",
        duration: "5 хв",
        level: "Всі рівні",
        video: "https://www.youtube.com/embed/gC_L9qAHVJ8",
        description: "Прес, спина. 3×30 сек. Від Team Body Project.",
        alternatives: [1, 2],
        points: 5
    },
    {
        id: 4,
        title: "Розтяжка спини (Розтяжка)",
        category: "Розтяжка",
        duration: "7 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/h2aBPh_2eEo",
        description: "Знімає напругу. Від FitnessBlender.",
        alternatives: [],
        points: 7
    },
    {
        id: 5,
        title: "Йога для гнучкості (Розтяжка)",
        category: "Розтяжка",
        duration: "10 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/9jAyRP0bqKA",
        description: "Покращує гнучкість. Від HASfit.",
        alternatives: [4],
        points: 10
    },
    {
        id: 6,
        title: "Кардіо для початківців (Кардіо)",
        category: "Кардіо",
        duration: "15 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/50kH47ZztHs",
        description: "Низькоінтенсивне кардіо. Від Team Body Project.",
        alternatives: [],
        points: 15
    },
    {
        id: 7,
        title: "Берпі для новачків (Інтенсив)",
        category: "Інтенсив",
        duration: "12 хв",
        level: "Початківець",
        video: "https://www.youtube.com/embed/cbKkB3POqaY",
        description: "HIIT без обладнання. Від Lucy Wyndham-Read.",
        alternatives: [],
        points: 20
    },
    {
        id: 8,
        title: "HIIT повне тіло (Інтенсив)",
        category: "Інтенсив",
        duration: "25 хв",
        level: "Середній",
        video: "https://www.youtube.com/embed/gC_L9qAHVJ8",
        description: "Повне тіло HIIT. Від FitnessBlender.",
        alternatives: [7],
        points: 25
    }
];