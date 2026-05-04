import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, BookOpen, Network, BrainCircuit, Plus, LogOut } from 'lucide-react';
import styles from './Sidebar.module.css';

const menuItems = [
  { icon: LayoutDashboard, label: 'Дашборд', path: '/dashboard' },
  { icon: BookOpen, label: 'Библиотека', path: '/library' },
  { icon: Network, label: 'Карта знаний', path: '/map' },
  { icon: BrainCircuit, label: 'Тренажер', path: '/quiz' },
];

export default function Sidebar() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('isLoggedIn');
    navigate('/');
  };

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logoArea} onClick={() => navigate('/dashboard')} style={{cursor: 'pointer'}}>
        <div className={styles.logoBox}>g</div>
        <span className={styles.logoText}>gist</span>
      </div>

      <button className={styles.createBtn} onClick={() => navigate('/')}>
        <Plus size={18} /> Создать
      </button>

      <nav className={styles.nav}>
        {/* Здесь мы выводим все пункты из массива автоматически */}
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = location.pathname === item.path;
          
          return (
            <Link 
              key={item.path} 
              to={item.path} 
              className={`${styles.navLink} ${isActive ? styles.active : ''}`}
            >
              <Icon size={20} />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <button onClick={handleLogout} className={styles.navLink} style={{marginTop: 'auto', border: 'none', background: 'none', width: '100%', cursor: 'pointer'}}>
        <LogOut size={20} /> Выйти
      </button>
    </aside>
  );
}
