// src/components/Gamification/AvatarView.jsx
import React, { useState, useEffect } from "react";
import { getUserXp, getAvailableAvatars, AVATARS } from "../../services/xp";
import "../../styles/gamification.css";

export default function AvatarView() {
    const [userXp, setUserXp] = useState(getUserXp());
    const [availableAvatars, setAvailableAvatars] = useState([]);
    const [selectedAvatar, setSelectedAvatar] = useState(userXp.avatar);

    useEffect(() => {
        const data = getUserXp();
        setUserXp(data);
        setSelectedAvatar(data.avatar);
        const avatars = getAvailableAvatars(data.level);
        setAvailableAvatars(avatars);
    }, []);

    const handleSelectAvatar = (avatarId) => {
        if (availableAvatars.find(a => a.id === avatarId)) {
            setSelectedAvatar(avatarId);
            const user = JSON.parse(localStorage.getItem("userData") || "{}");
            user.avatar = avatarId;
            localStorage.setItem("userData", JSON.stringify(user));
            setUserXp({ ...userXp, avatar: avatarId });
        }
    };

    const getAvatarEmoji = (avatarId) => {
        const emojis = {
            default: "👤",
            warrior: "⚔️",
            champion: "🏆",
            master: "👑",
            legend: "🌟"
        };
        return emojis[avatarId] || "👤";
    };

    return (
        <div className="avatar-view-container">
            <div className="avatar-display">
                <div className="avatar-large">
                    <span className="avatar-emoji-large">{getAvatarEmoji(selectedAvatar)}</span>
                    <div className="avatar-level-ring">
                        <span className="avatar-level-text">{userXp.level}</span>
                    </div>
                </div>
                <div className="avatar-info">
                    <h3 className="avatar-name">{AVATARS.find(a => a.id === selectedAvatar)?.name || "Базовий"}</h3>
                    <p className="avatar-title">{userXp.title}</p>
                </div>
            </div>

            <div className="avatars-grid">
                <h3 className="avatars-title">Доступні аватари</h3>
                <div className="avatars-list">
                    {AVATARS.map(avatar => {
                        const isAvailable = avatar.unlocked || avatar.levelRequired <= userXp.level;
                        const isSelected = selectedAvatar === avatar.id;
                        
                        return (
                            <div
                                key={avatar.id}
                                className={`avatar-item ${isSelected ? "selected" : ""} ${!isAvailable ? "locked" : ""}`}
                                onClick={() => isAvailable && handleSelectAvatar(avatar.id)}
                            >
                                <div className="avatar-item-emoji">{getAvatarEmoji(avatar.id)}</div>
                                <div className="avatar-item-info">
                                    <span className="avatar-item-name">{avatar.name}</span>
                                    {!isAvailable && (
                                        <span className="avatar-item-requirement">
                                            Рівень {avatar.levelRequired}
                                        </span>
                                    )}
                                </div>
                                {isSelected && <span className="avatar-check">✓</span>}
                                {!isAvailable && <span className="avatar-lock">🔒</span>}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
