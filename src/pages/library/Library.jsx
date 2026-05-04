import React from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../../layout/sidebar/Sidebar';
import styles from './Library.module.css';
import { motion } from 'framer-motion';

const MOCK_NOTES = [
  { id: 1, title: 'Основы нейронных сетей', tag: '#ии', date: '2 часа назад', url: 'https://youtube.com' },
  { id: 2, title: 'История развития веба', tag: '#it', date: 'Вчера', url: 'https://youtube.com' },
  { id: 3, title: 'Краткий гайд по квантовой физике', tag: '#наука', date: '3 мая', url: 'https://youtube.com' },
];

export default function Library() {
  const navigate = useNavigate();

  const openNote = (note) => {
    navigate('/editor', { state: { url: note.url, title: note.title } });
  };

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <header className={styles.header}>
          <div>
            <h1 className={styles.title}>Моя Библиотека</h1>
            <p className={styles.stats}>Всего конспектов: {MOCK_NOTES.length}</p>
          </div>
        </header>

        <div className={styles.grid}>
          {MOCK_NOTES.map((note, index) => (
            <motion.div 
              key={note.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={styles.card} 
              onClick={() => openNote(note)}
            >
              <h3 className={styles.cardTitle}>{note.title}</h3>
              <div className={styles.cardFooter}>
                <span className={styles.tag}>{note.tag}</span>
                <span className={styles.date}>{note.date}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </main>
    </div>
  );
}
