// src/components/TrainingPlan.jsx
import React, { useState } from 'react';
import { savePlan } from '../services/plan';

const TrainingPlan = ({ user }) => {
    const [week, setWeek] = useState(1);
    const [day, setDay] = useState('Понеділок');
    const [exercise, setExercise] = useState('');
    const [sets, setSets] = useState('');
    const [reps, setReps] = useState('');

    const handleSave = async () => {
        if (!exercise || !sets || !reps) return;
        await savePlan({
            userId: user.id,
            week,
            day,
            exercise,
            sets: parseInt(sets),
            reps: parseInt(reps)
        });
        // src/components/TrainingPlan.jsx — ЗАМІНИ
// alert('Вправу додано!');

        console.log('Вправу додано!');
        setExercise(''); setSets(''); setReps('');
    };

    return (
        <div style={{ margin: '2rem 0', padding: '1.5rem', background: '#f0f5f3', borderRadius: '12px' }}>
            <h3>Додати вправу до плану</h3>
            <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: '1fr 1fr', marginTop: '1rem' }}>
                <select value={week} onChange={e => setWeek(e.target.value)}>
                    {[1,2,3,4].map(w => <option key={w} value={w}>Тиждень {w}</option>)}
                </select>
                <select value={day} onChange={e => setDay(e.target.value)}>
                    {['Понеділок','Вівторок','Середа','Четвер','П\'ятниця','Субота','Неділя'].map(d =>
                        <option key={d} value={d}>{d}</option>
                    )}
                </select>
                <input
                    placeholder="Вправа (Присідання)"
                    value={exercise}
                    onChange={e => setExercise(e.target.value)}
                    data-testid="input-exercise"
                />
                <input
                    type="number"
                    placeholder="Сети"
                    value={sets}
                    onChange={e => setSets(e.target.value)}
                    data-testid="input-sets"
                />
                <input
                    type="number"
                    placeholder="Повторів"
                    value={reps}
                    onChange={e => setReps(e.target.value)}
                    data-testid="input-reps"
                />
                <button
                    onClick={handleSave}
                    disabled={!exercise || !sets || !reps}
                    data-testid="save-plan-btn"
                >
                    Додати вправу
                </button>
            </div>
        </div>
    );
};

export default TrainingPlan;