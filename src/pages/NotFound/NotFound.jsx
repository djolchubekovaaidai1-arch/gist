import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';
import { motion } from 'framer-motion';
import styles from './NotFound.module.css';

export default function NotFound() {
  return (
    <div className={styles.container}>
      <div className={styles.errorCode}>404</div>
      
      <motion.div 
        className={styles.content}
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex justify-center mb-6">
          <Compass size={64} className="text-indigo-600 animate-pulse" />
        </div>
        <h1 className={styles.title}>Суть потеряна</h1>
        <p className={styles.text}>
          Похоже, эта страница не содержит никаких полезных знаний. 
          Давай вернемся к твоим конспектам.
        </p>
        <Link to="/" className={styles.homeBtn}>
          Вернуться на главную
        </Link>
      </motion.div>
    </div>
  );
}
