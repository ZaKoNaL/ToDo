"use client";

import Link from "next/link";
import styles from "@/app/layout.module.css";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthProvider";

export default function Header() {

  const { user } = useAuth();

  async function handleLogout() {
    await supabase.auth.signOut();
  }

  return (
    <header className={styles.header}>
      <div className={styles.headerInner}>
        <div className={styles.title}>To-Do List</div>

        <nav className={styles.nav}>
          {user && (
            <button className={styles.navLink} onClick={handleLogout}>
              Выйти
            </button>
          )}
        </nav>
      </div>
    </header>
  );
}