// src/components/Gamification/FamilyGroup.jsx
import React, { useState, useEffect } from "react";
import { getFamilyGroups, joinFamilyGroup, createFamilyGroup, reactToProgress } from "../../services/family";
import "../../styles/gamification.css";

export default function FamilyGroup() {
    const [groups, setGroups] = useState([]);
    const [userGroup, setUserGroup] = useState(null);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showJoinModal, setShowJoinModal] = useState(false);
    const [groupName, setGroupName] = useState("");
    const [joinCode, setJoinCode] = useState("");

    useEffect(() => {
        loadGroups();
        loadUserGroup();
    }, []);

    const loadGroups = () => {
        const data = getFamilyGroups();
        setGroups(data);
    };

    const loadUserGroup = () => {
        const user = JSON.parse(localStorage.getItem("userData") || "{}");
        if (user.familyGroupId) {
            const group = groups.find(g => g.id === user.familyGroupId);
            setUserGroup(group);
        }
    };

    const handleCreateGroup = () => {
        if (!groupName.trim()) {
            alert("Введіть назву групи");
            return;
        }
        const group = createFamilyGroup(groupName);
        setUserGroup(group);
        setShowCreateModal(false);
        setGroupName("");
        loadGroups();
    };

    const handleJoinGroup = () => {
        if (!joinCode.trim()) {
            alert("Введіть код групи");
            return;
        }
        const success = joinFamilyGroup(joinCode);
        if (success) {
            loadUserGroup();
            setShowJoinModal(false);
            setJoinCode("");
        } else {
            alert("Групу не знайдено");
        }
    };

    const handleReact = (memberId, reaction) => {
        reactToProgress(memberId, reaction);
        loadUserGroup();
    };

    if (!userGroup) {
        return (
            <div className="family-group-container">
                <div className="family-group-empty">
                    <h2>Сімейний / Командний режим</h2>
                    <p>Створіть або приєднайтеся до групи для спільного прогресу</p>
                    
                    <div className="family-group-actions">
                        <button
                            className="family-btn primary"
                            onClick={() => setShowCreateModal(true)}
                        >
                            Створити групу
                        </button>
                        <button
                            className="family-btn secondary"
                            onClick={() => setShowJoinModal(true)}
                        >
                            Приєднатися до групи
                        </button>
                    </div>
                </div>

                {showCreateModal && (
                    <div className="family-modal-overlay" onClick={() => setShowCreateModal(false)}>
                        <div className="family-modal" onClick={(e) => e.stopPropagation()}>
                            <h3>Створити групу</h3>
                            <input
                                type="text"
                                className="family-input"
                                placeholder="Назва групи"
                                value={groupName}
                                onChange={(e) => setGroupName(e.target.value)}
                            />
                            <div className="family-modal-actions">
                                <button onClick={() => setShowCreateModal(false)}>Скасувати</button>
                                <button onClick={handleCreateGroup}>Створити</button>
                            </div>
                        </div>
                    </div>
                )}

                {showJoinModal && (
                    <div className="family-modal-overlay" onClick={() => setShowJoinModal(false)}>
                        <div className="family-modal" onClick={(e) => e.stopPropagation()}>
                            <h3>Приєднатися до групи</h3>
                            <input
                                type="text"
                                className="family-input"
                                placeholder="Код групи"
                                value={joinCode}
                                onChange={(e) => setJoinCode(e.target.value)}
                            />
                            <div className="family-modal-actions">
                                <button onClick={() => setShowJoinModal(false)}>Скасувати</button>
                                <button onClick={handleJoinGroup}>Приєднатися</button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    }

    return (
        <div className="family-group-container">
            <div className="family-group-header">
                <h2 className="family-group-name">{userGroup.name}</h2>
                <div className="family-group-code">
                    Код: <strong>{userGroup.code}</strong>
                </div>
            </div>

            <div className="family-stats">
                <div className="family-stat-card">
                    <span className="family-stat-label">Учасників</span>
                    <span className="family-stat-value">{userGroup.members.length}</span>
                </div>
                <div className="family-stat-card">
                    <span className="family-stat-label">Загальний прогрес</span>
                    <span className="family-stat-value">{userGroup.totalProgress}%</span>
                </div>
            </div>

            <div className="family-members">
                <h3 className="family-members-title">Учасники</h3>
                <div className="family-members-list">
                    {userGroup.members.map(member => (
                        <div key={member.id} className="family-member-card">
                            <div className="member-avatar">{member.avatar || "👤"}</div>
                            <div className="member-info">
                                <div className="member-name">{member.name}</div>
                                <div className="member-stats">
                                    <span>Рівень: {member.level}</span>
                                    <span>XP: {member.xp}</span>
                                    <span>Серія: {member.streak} днів</span>
                                </div>
                            </div>
                            <div className="member-reactions">
                                <button
                                    className="reaction-btn"
                                    onClick={() => handleReact(member.id, "like")}
                                >
                                    👍
                                </button>
                                <button
                                    className="reaction-btn"
                                    onClick={() => handleReact(member.id, "fire")}
                                >
                                    🔥
                                </button>
                                <button
                                    className="reaction-btn"
                                    onClick={() => handleReact(member.id, "clap")}
                                >
                                    👏
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
