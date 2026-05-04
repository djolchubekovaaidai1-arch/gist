import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../layout/sidebar/Sidebar';
import styles from './Dashboard.module.css';
import { Play, BookOpen, BrainCircuit, LogOut } from 'lucide-react';

export default function Dashboard() {
    const navigate = useNavigate();
    
    // 1. Берем данные последнего конспекта из памяти
    const lastVideoUrl = localStorage.getItem('gist_last_video') || "https://youtube.com";
    const lastNoteTitle = localStorage.getItem('gist_last_title') || "Основы нейронных сетей";
    const stats = JSON.parse(localStorage.getItem('gist_stats') || '{"known": 0, "forgot": 0}');

    const handleContinue = () => {
        // 2. При клике переходим в редактор с нужными данными
        navigate('/editor', { state: { url: lastVideoUrl, title: lastNoteTitle } });
    };

    const handleLogout = () => {
        localStorage.removeItem('isLoggedIn');
        navigate('/');
    };

    return (
        <div className={styles.layout}>
            <Sidebar />
            <main className={styles.main}>
                <div className={styles.headerArea}>
                    <div className={styles.welcome}>
                        <h1 className={styles.title}>Привет! </h1>
                        <p className="text-slate-500">Твой мозг сегодня поработал на славу.</p>
                    </div>
                    <button className={styles.logoutBtn} onClick={handleLogout}>
                        <LogOut size={18} /> Выйти
                    </button>
                </div>

                <div className={styles.grid}>
                    <div>
                        <h2 className={styles.sectionTitle}>Продолжить изучение</h2>
                        
                        {/* КАРТОЧКА ТЕПЕРЬ КЛИКАБЕЛЬНА */}
                        <div className={styles.recentCard} onClick={handleContinue} style={{cursor: 'pointer'}}>
                            <div className="p-3 bg-indigo-100 text-indigo-600 rounded-xl">
                                <Play size={20} fill="currentColor" />
                            </div>
                            <div>
                                <h3 className="font-bold text-slate-800">{lastNoteTitle}</h3>
                                <p className="text-xs text-indigo-500 font-semibold uppercase tracking-wider">
                                    Нажми, чтобы продолжить →
                                </p>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-6">
                        <div className={styles.statCard}>
                            <div className={styles.statNumber}>3</div>
                            <p className="text-sm font-bold text-slate-600 uppercase tracking-wider text-center">Конспектов создано</p>
                        </div>
                        <div className={styles.statCard} style={{ backgroundColor: '#eef2ff' }}>
                            <div className="flex justify-center mb-2 text-indigo-600"><BrainCircuit size={32} /></div>
                            <p className="text-sm font-bold text-indigo-600 uppercase tracking-wider text-center">
                                Выучено карточек: {stats.known}
                            </p>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
