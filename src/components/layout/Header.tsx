import { NavLink } from 'react-router-dom';
import { XPBadge } from '../ui';
import { useAppSelector } from '../../hooks/useStore';
import styles from './Header.module.css';

export function Header() {
  const streak = useAppSelector((s) => s.gamification.streak);

  return (
    <header className={styles.header}>
      <div className={styles.content}>
        <NavLink to="/" className={styles.logo}>
          <div className={styles.logoIcon}>Q</div>
          <span className={styles.logoText}>QuestPro</span>
        </NavLink>

        <nav className={styles.nav}>
          <NavLink to="/" end className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>Dashboard</NavLink>
          <NavLink to="/simulados" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>Simulados</NavLink>
          <NavLink to="/revisao" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>Revisão</NavLink>
          <NavLink to="/desempenho" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>Desempenho</NavLink>
          <NavLink to="/conquistas" className={({ isActive }) => isActive ? styles.navLinkActive : styles.navLink}>Conquistas</NavLink>
        </nav>

        <div className={styles.actions}>
          {streak > 0 && (
            <div className={styles.streak}>
              <span>🔥</span>
              <span>{streak}</span>
            </div>
          )}
          <XPBadge />
        </div>
      </div>
    </header>
  );
}
