import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { LogIn } from 'lucide-react';
import styles from './Auth.module.css';

export default function Auth() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    localStorage.setItem('isLoggedIn', 'true');
    localStorage.setItem('userName', email.split('@')[0]); // Сохраним имя из почты
    navigate('/dashboard');
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Вход в Gist</h1>
        <form onSubmit={handleLogin}>
          <input 
            className={styles.input} 
            type="email" 
            placeholder="Ваш e-mail" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <button type="submit" className={styles.submitBtn}>Войти и начать</button>
        </form>
      </div>
    </div>
  );
}
