// src/components/Workouts/WorkoutCard.jsx
import React, { useState } from 'react';
import { workouts } from '../../data/workouts';
import '../../styles/workout-card.css';

const WorkoutCard = ({ workout, onAddToPlan, onReplace }) => {
    const [showAlternatives, setShowAlternatives] = useState(false);
    const [showModal, setShowModal] = useState(false);

    const alts = workout.alternatives.map(id => workouts.find(w => w.id === id)).filter(Boolean);

    return (
        <>
            <div className="workout-card">
                <div className="workout-card-content">
                    <div className="workout-card-header">
                        <h3 className="workout-card-title">{workout.title}</h3>
                        <span className="workout-card-points-badge">+{workout.points} очок</span>
                    </div>
                    
                    <div className="workout-card-meta">
                        <span className="workout-badge category">{workout.category}</span>
                        <span className="workout-badge duration">{workout.duration}</span>
                        <span className="workout-badge level">{workout.level}</span>
                    </div>
                    
                    <p className="workout-card-description">{workout.description}</p>

                    <div className="workout-card-actions">
                        <button
                            className="workout-btn primary"
                            onClick={() => onAddToPlan(workout)}
                        >
                            <span>+</span>
                            <span>Додати в план</span>
                        </button>
                        {alts.length > 0 && (
                            <button
                                className="workout-btn secondary"
                                onClick={() => setShowAlternatives(!showAlternatives)}
                            >
                                Замінити
                            </button>
                        )}
                        <button
                            className="workout-btn icon"
                            onClick={() => setShowModal(true)}
                            aria-label="Переглянути відео"
                        >
                            ▶
                        </button>
                    </div>

                    {showAlternatives && (
                        <div className="workout-alternatives">
                            <p className="alternatives-title">Схожі вправи:</p>
                            {alts.map(alt => (
                                <button
                                    key={alt.id}
                                    className="alternative-btn"
                                    onClick={() => { onReplace(workout.id, alt); setShowAlternatives(false); }}
                                >
                                    {alt.title} ({alt.duration}, +{alt.points} очок)
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {showModal && (
                <div className="workout-modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="workout-modal" onClick={(e) => e.stopPropagation()}>
                        <button className="modal-close" onClick={() => setShowModal(false)}>×</button>
                        <h3 className="modal-title">{workout.title}</h3>
                        <div className="modal-video">
                            <iframe
                                src={workout.video}
                                title={workout.title}
                                allowFullScreen
                            ></iframe>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default WorkoutCard;