import React, { useState } from 'react';
import Sidebar from '../../layout/sidebar/Sidebar';
import styles from './Quiz.module.css';
import { X, Check, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const FLASHCARDS = [
  { q: "Что такое нейронная сеть?", a: "Математическая модель, имитирующая работу мозга." },
  { q: "Что делает функция активации?", a: "Определяет выходной сигнал нейрона." },
  { q: "Что такое эпоха в обучении?", a: "Один полный проход нейросети через весь датасет." },
];

export default function Quiz() {
  const [current, setCurrent] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const nextCard = () => {
    setFlipped(false);
    setTimeout(() => {
      setCurrent((prev) => (prev + 1) % FLASHCARDS.length);
    }, 150);
  };

  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <div className={styles.container}>
          <AnimatePresence mode="wait">
            <motion.div 
              key={current}
              initial={{ x: 300, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -300, opacity: 0 }}
              className={`${styles.card} ${flipped ? styles.cardFlipped : ''}`}
              onClick={() => setFlipped(!flipped)}
            >
              <div className={`${styles.cardSide} ${styles.front}`}>
                <span className="text-indigo-600 font-bold mb-4">Вопрос</span>
                <h2 className="text-2xl font-black">{FLASHCARDS[current].q}</h2>
                <p className="mt-8 text-slate-400 text-sm italic">Нажми, чтобы увидеть ответ</p>
              </div>
              <div className={`${styles.cardSide} ${styles.back}`}>
                <span className="text-indigo-200 font-bold mb-4">Ответ</span>
                <h2 className="text-xl font-medium leading-relaxed">{FLASHCARDS[current].a}</h2>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className={styles.controls}>
          <button className={`${styles.btn} ${styles.forgot}`} onClick={nextCard}>
            <X size={32} />
          </button>
          <button className={`${styles.btn} ${styles.know}`} onClick={nextCard}>
            <Check size={32} />
          </button>
        </div>
      </main>
    </div>
  );
}
