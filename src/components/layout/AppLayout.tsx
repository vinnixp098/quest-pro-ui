import type { ReactNode } from 'react';
import { Header } from './Header';
import styles from './AppLayout.module.css';

export function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className={styles.root}>
      <Header />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
