// src/components/Achievements/Badge.jsx
import React from 'react';
import '../../styles/badge.css';

const Badge = ({ badge }) => {
    return (
        <div className={`badge-card ${badge.unlocked ? 'unlocked' : 'locked'}`}>
            <div className="badge-icon">{badge.icon}</div>
            <div className="badge-content">
                <h3 className="badge-title">{badge.title}</h3>
                <p className="badge-description">{badge.description}</p>
            </div>
            {!badge.unlocked && (
                <div className="badge-lock-overlay">
                    <span>🔒</span>
                </div>
            )}
        </div>
    );
};

export default Badge;
