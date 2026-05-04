import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Sparkles, FileText, ArrowRight, Play } from 'lucide-react';
import styles from './Home.module.css';

export default function Home() {
  const [url, setUrl] = useState('');
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';

  const handleStart = (e) => {
    e.preventDefault();
    if (url) {
      if (isLoggedIn) {
        // Если вошел — сразу к делу
        navigate('/editor', { state: { url } });
      } else {
        // Если гость — сначала познакомиться
        navigate('/auth');
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoArea} onClick={() => navigate(isLoggedIn ? '/dashboard' : '/')}>
          <div className={styles.logoBox}>g</div>
          <span className={styles.logoText}>gist</span>
        </div>
        {isLoggedIn ? (
          <Link className={styles.loginBtn} to="/dashboard">В кабинет</Link>
        ) : (
          <Link className={styles.loginBtn} to="/auth">Войти</Link>
        )}
      </header>

      <main className={styles.hero}>
        <h1 className={styles.title}>Превращай шум в <span className={styles.accent}>знания</span></h1>
        <div className={styles.inputWrapper}>
          <form onSubmit={handleStart}>
            <input 
              type="text" 
              className={styles.input}
              placeholder="Вставь ссылку на YouTube..."
              value={url}
              onChange={(e) => setUrl(e.target.value)}
            />
            <button type="submit" className={styles.button}>
              Начать <ArrowRight size={18} />
            </button>
          </form>
        </div>
      </main>
    </div>
  );
}
