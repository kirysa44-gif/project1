// src/components/Achievements/Badge.jsx
import React from 'react';

const Badge = ({ user }) => {
    const points = user?.points ?? 0;

    return (
        <div
            style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                borderRadius: '999px',
                background: '#fff3cd',
                color: '#7c5c00',
                fontWeight: 600,
                fontSize: '0.9rem',
            }}
        >
            Очки: {points}
        </div>
    );
};

export default Badge;
