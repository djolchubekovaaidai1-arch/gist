import React, { useState } from 'react';
import { X, CheckCircle2, Circle } from 'lucide-react';
import styles from './QuizModal.module.css'; // Сейчас создадим и его

export default function QuizModal({ isOpen, onClose }) {
  const [selected, setSelected] = useState(null);
  const [isSubmitted, setIsSubmitted] = useState(false);

  if (!isOpen) return null;

  // Пример вопроса, который мог бы сгенерировать ИИ
  const quizData = {
    question: "Какова основная функция скрытых слоев в нейронной сети?",
    options: [
      "Простое хранение входящих данных",
      "Сложные математические вычисления и поиск паттернов",
      "Вывод финального результата пользователю",
      "Охлаждение процессора при работе алгоритма"
    ],
    correct: 1
  };

  const handleCheck = () => {
    if (selected !== null) setIsSubmitted(true);
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <button className={styles.closeBtn} onClick={onClose}><X size={20}/></button>
        
        <div className={styles.header}>
          <span className={styles.badge}>AI Quiz</span>
          <h2 className={styles.question}>{quizData.question}</h2>
        </div>

        <div className={styles.options}>
          {quizData.options.map((option, index) => (
            <button 
              key={index}
              className={`${styles.optionCard} ${selected === index ? styles.selected : ''} ${isSubmitted && index === quizData.correct ? styles.correct : ''}`}
              onClick={() => !isSubmitted && setSelected(index)}
            >
              {selected === index ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              {option}
            </button>
          ))}
        </div>

        {!isSubmitted ? (
          <button className={styles.submitBtn} onClick={handleCheck} disabled={selected === null}>
            Проверить ответ
          </button>
        ) : (
          <div className={styles.result}>
            {selected === quizData.correct ? "🎉 Отлично! Ты усвоил материал." : "👀 Почти, попробуй перечитать этот блок."}
            <button className={styles.nextBtn} onClick={onClose}>Понятно</button>
          </div>
        )}
      </div>
    </div>
  );
}
