// src/components/Workouts/WorkoutCard.jsx
import React, { useState } from 'react';
import { workouts } from '../../data/workouts';

const WorkoutCard = ({ workout, onAddToPlan, onReplace }) => {
    const [showAlternatives, setShowAlternatives] = useState(false);

    const alts = workout.alternatives.map(id => workouts.find(w => w.id === id)).filter(Boolean);

    return (
        <div style={{
            background: 'white',
            borderRadius: '12px',
            overflow: 'hidden',
            boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
            marginBottom: '1rem'
        }}>
            <div style={{ padding: '1rem' }}>
                <h3 style={{ marginBottom: '0.5rem', color: '#1A2A26' }}>{workout.title}</h3>
                <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem', fontSize: '0.9rem', color: '#6B8E7F' }}>
                    <span>{workout.category}</span>
                    <span>•</span>
                    <span>{workout.duration}</span>
                    <span>•</span>
                    <span>{workout.level}</span>
                </div>
                <p style={{ color: '#2F3E3A', marginBottom: '1rem', fontSize: '0.95rem' }}>{workout.description}</p>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button
                        onClick={() => onAddToPlan(workout)}
                        style={{ background: '#6B8E7F', color: 'white', padding: '0.5rem 1rem', fontSize: '0.9rem', borderRadius: '6px' }}
                    >
                        Додати в план (+{workout.points} очок)
                    </button>
                    {alts.length > 0 && (
                        <button
                            onClick={() => setShowAlternatives(!showAlternatives)}
                            style={{ background: '#B8C5BC', color: '#1A2A26', padding: '0.5rem 1rem', fontSize: '0.9rem', borderRadius: '6px' }}
                        >
                            Замінити
                        </button>
                    )}
                </div>

                {showAlternatives && (
                    <div style={{ marginTop: '1rem', padding: '1rem', background: '#F8F0E9', borderRadius: '8px' }}>
                        <p style={{ fontWeight: 600, marginBottom: '0.5rem' }}>Схожі вправи:</p>
                        {alts.map(alt => (
                            <button
                                key={alt.id}
                                onClick={() => { onReplace(workout.id, alt); setShowAlternatives(false); }}
                                style={{ display: 'block', width: '100%', textAlign: 'left', padding: '0.5rem', marginBottom: '0.5rem', background: 'white', border: '1px solid #B8C5BC', borderRadius: '6px' }}
                            >
                                {alt.title} ({alt.duration}, +{alt.points} очок)
                            </button>
                        ))}
                    </div>
                )}
            </div>

            <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, overflow: 'hidden' }}>
                <iframe
                    src={workout.video}
                    title={workout.title}
                    style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', border: 0 }}
                    allowFullScreen
                ></iframe>
            </div>
        </div>
    );
};

export default WorkoutCard;