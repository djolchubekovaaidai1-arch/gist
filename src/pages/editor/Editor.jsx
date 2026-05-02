import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Sidebar from '../../layout/sidebar/Sidebar';
import QuizModal from '../../components/QuizModal/QuizModal';
import { Sparkles, Save, Share2, Languages } from 'lucide-react';
import styles from './Editor.module.css';

export default function Editor() {
  const location = useLocation();
  const [isQuizOpen, setIsQuizOpen] = useState(false);
  const [noteText, setNoteText] = useState('');
  
  // Получаем ссылку из состояния перехода (с главной страницы)
  const rawUrl = location.state?.url || "";

  // Функция для очистки ссылки YouTube, чтобы она работала в плеере
  const getEmbedUrl = (url) => {
  if (!url) return null;
  try {
    let videoId = '';
    if (url.includes('youtu.be/')) {
      // Для коротких ссылок типа youtu.be/ID
      videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
    } else if (url.includes('://youtube.com')) {
      // Для обычных ссылок типа ://youtube.com?v=ID
      const urlParams = new URLSearchParams(new URL(url).search);
      videoId = urlParams.get('v');
    } else if (url.includes('://youtube.com')) {
      // Если уже вставили embed ссылку
      videoId = url.split('embed/')[1].split(/[?#]/)[0];
    }
    
    return videoId ? `https://www.://youtube.com${videoId}` : null;
  } catch (e) {
    console.error("Ошибка парсинга ссылки:", e);
    return null;
  }
};


  const embedUrl = getEmbedUrl(rawUrl);

  // Автосохранение в локальную память (чтобы текст не пропадал)
  useEffect(() => {
    const saved = localStorage.getItem('gist_current_note');
    if (saved) setNoteText(saved);
  }, []);

  const handleInput = (e) => {
    const text = e.currentTarget.innerHTML;
    localStorage.setItem('gist_current_note', text);
  };

  return (
    <div className={styles.layout}>
      {/* Наш модульный сайдбар */}
      <Sidebar />

      <main className={styles.mainContent}>
        
        {/* ЛЕВАЯ ЧАСТЬ: Видеоплеер */}
        <div className={styles.videoSection}>
          {embedUrl ? (
            <iframe
              width="100%"
              height="100%"
              src={embedUrl}
              title="Gist Video Player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          ) : (
            <div className="flex flex-col items-center text-slate-500 gap-4">
              <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center">
                <Save size={24} />
              </div>
              <p>Видео не найдено. Вернитесь на главную и вставьте ссылку.</p>
            </div>
          )}
        </div>

        {/* ПРАВАЯ ЧАСТЬ: Умный редактор */}
        <div className={styles.editorSection}>
          
          {/* Верхняя панель инструментов */}
          <div className={styles.toolbar}>
            <div className={styles.toolGroup}>
              <button className={styles.iconBtn} title="Сохранить"><Save size={18}/></button>
              <button className={styles.iconBtn} title="Поделиться"><Share2 size={18}/></button>
              <button className={styles.iconBtn} title="Перевести"><Languages size={18}/></button>
            </div>
            <button 
              className={styles.aiButton}
              onClick={() => setIsQuizOpen(true)}
            >
              <Sparkles size={16} />
              Сгенерировать тест
            </button>
          </div>

          {/* Область написания конспекта */}
          <article className={styles.article}>
            <h1 
              className={styles.title} 
              contentEditable 
              suppressContentEditableWarning
              spellCheck="false"
            >
              Новый умный конспект
            </h1>
            
            <div 
              className={styles.content} 
              contentEditable 
              suppressContentEditableWarning
              spellCheck="false"
              onInput={handleInput}
              dangerouslySetInnerHTML={{ __html: noteText || '<p>Начните записывать мысли здесь...</p>' }}
            />
          </article>
        </div>
      </main>

      {/* Окно теста (A, B, C, D) */}
      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </div>
  );
}
