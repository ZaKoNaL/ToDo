"use client";
import "./globals.css";
import Link from "next/link";
import { Provider } from "react-redux";
import { store } from "@/store";
import styles from "./layout.module.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <Provider store={store}>
          <header className={styles.header}>
            <div className={styles.headerInner}>
              <Link href="/" className={styles.titleLink}>
                <div className={styles.title}>To-Do List</div>
              </Link>
              <nav className={styles.nav}>
                <Link href="/" className={styles.navLink}>Доска</Link>
                <Link href="/auth" className={styles.navLink}>Вход / Регистрация</Link>
              </nav>
            </div>
          </header>
          <main className={styles.main}>{children}</main>
        </Provider>
      </body>
    </html>
  );
}