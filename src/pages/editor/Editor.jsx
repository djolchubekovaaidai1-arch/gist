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
  
  // 1. Получаем данные (ссылку и заголовок) из навигации
  const rawUrl = location.state?.url || localStorage.getItem('gist_last_video') || "";
  const title = location.state?.title || "Новый умный конспект";

  // 2. Сохраняем это видео как "последнее открытое" для Дашборда
  useEffect(() => {
    if (rawUrl) {
      localStorage.setItem('gist_last_video', rawUrl);
      localStorage.setItem('gist_last_title', title);
    }
  }, [rawUrl, title]);

  // 3. Загружаем сохраненный текст конспекта при старте
  useEffect(() => {
    const saved = localStorage.getItem('gist_current_note');
    if (saved) setNoteText(saved);
  }, []);

  // Функция для очистки ссылки YouTube
  const getEmbedUrl = (url) => {
    if (!url) return null;
    try {
      let videoId = '';
      if (url.includes('youtu.be/')) {
        videoId = url.split('youtu.be/')[1].split(/[?#]/)[0];
      } else if (url.includes('://youtube.com')) {
        const urlParams = new URLSearchParams(new URL(url).search);
        videoId = urlParams.get('v');
      } else if (url.includes('://youtube.com')) {
        videoId = url.split('embed/')[1].split(/[?#]/)[0];
      }
      return videoId ? `https://www.://youtube.com${videoId}` : null;
    } catch (e) {
      return null;
    }
  };

  const embedUrl = getEmbedUrl(rawUrl);

  // --- ЛОГИКА КНОПОК ---
  const handleSave = () => {
    const content = document.querySelector(`.${styles.content}`).innerHTML;
    localStorage.setItem('gist_current_note', content);
    alert('Конспект успешно сохранен! ✅');
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    alert('Ссылка скопирована! 🔗');
  };

  const handleInput = (e) => {
    const text = e.currentTarget.innerHTML;
    localStorage.setItem('gist_current_note', text);
  };

  return (
    <div className={styles.layout}>
      <Sidebar />

      <main className={styles.mainContent}>
        {/* Видеоплеер */}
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
            <div className="text-slate-500 text-center">
              <p>Видео не найдено. Вставьте ссылку на главной.</p>
            </div>
          )}
        </div>

        {/* Редактор */}
        <div className={styles.editorSection}>
          <div className={styles.toolbar}>
            <div className={styles.toolGroup}>
              <button className={styles.iconBtn} onClick={handleSave} title="Сохранить">
                <Save size={18}/>
              </button>
              <button className={styles.iconBtn} onClick={handleShare} title="Поделиться">
                <Share2 size={18}/>
              </button>
              <button className={styles.iconBtn} onClick={() => alert('Gist Pro: Перевод скоро!')}>
                <Languages size={18}/>
              </button>
            </div>
            
            <button className={styles.aiButton} onClick={() => setIsQuizOpen(true)}>
              <Sparkles size={16} /> Сгенерировать тест
            </button>
          </div>

          <article className={styles.article}>
            <h1 className={styles.title} contentEditable suppressContentEditableWarning spellCheck="false">
              {title}
            </h1>
            
            <div 
              className={styles.content} 
              contentEditable 
              suppressContentEditableWarning
              spellCheck="false"
              onInput={handleInput}
              dangerouslySetInnerHTML={{ __html: noteText || '<p>Начните писать здесь...</p>' }}
            />
          </article>
        </div>
      </main>

      <QuizModal isOpen={isQuizOpen} onClose={() => setIsQuizOpen(false)} />
    </div>
  );
}
