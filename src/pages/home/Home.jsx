import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, FileText, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './Home.module.css'; // Импорт модулей

export default function Home() {
  const [url, setUrl] = useState('');
  const navigate = useNavigate();

  const handleStart = (e) => {
    e.preventDefault();
    if (url) navigate('/editor', { state: { url } });
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <div className={styles.logoArea}>
          <div className={styles.logoBox}>g</div>
          <span className={styles.logoText}>gist</span>
        </div>
        <button className={styles.loginBtn}>Войти</button>
      </header>

      <main className={styles.hero}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className={styles.title}>
            Превращай шум в <span className={styles.accent}>знания</span>
          </h1>
          <p className={styles.description}>
            Вставь ссылку на видео или документ. Gist выделит главное и создаст тесты.
          </p>
        </motion.div>

        <div className={styles.inputWrapper}>
          <form onSubmit={handleStart}>
            <input 
              type="text" 
              className={styles.input}
              placeholder="Вставь ссылку на YouTube или PDF..."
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
