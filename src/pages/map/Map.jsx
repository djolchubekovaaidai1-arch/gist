import React from 'react';
import Sidebar from '../../layout/sidebar/Sidebar';
import styles from './Map.module.css';
import { motion } from 'framer-motion';

const NODES = [
  { id: 1, title: 'Нейросети', x: 200, y: 150, size: 80 },
  { id: 2, title: 'Python', x: 400, y: 300, size: 60 },
  { id: 3, title: 'Веб-дизайн', x: 150, y: 400, size: 70 },
  { id: 4, title: 'Кванты', x: 600, y: 200, size: 90 },
  { id: 5, title: 'React', x: 500, y: 450, size: 65 },
];

export default function Map() {
  return (
    <div className={styles.layout}>
      <Sidebar />
      <main className={styles.main}>
        <div className={styles.canvas}>
          {NODES.map((node) => (
            <motion.div
              key={node.id}
              drag
              dragConstraints={{ left: 0, right: 800, top: 0, bottom: 600 }}
              initial={{ x: node.x, y: node.y, opacity: 0 }}
              animate={{ opacity: 1 }}
              className={styles.node}
              style={{ width: node.size, height: node.size }}
            >
              <div className={styles.label}>{node.title}</div>
              {/* Внутренняя точка свечения */}
              <div className="w-2 h-2 bg-indigo-600 rounded-full animate-pulse" />
            </motion.div>
          ))}
        </div>

        <div className={styles.controls}>
          <p className="text-xs opacity-70">Интерактивная карта знаний</p>
          <p className="text-sm font-bold">Узлов: {NODES.length}</p>
        </div>
      </main>
    </div>
  );
}
