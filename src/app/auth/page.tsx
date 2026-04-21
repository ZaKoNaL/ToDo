"use client";

import { FormEvent, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";
import styles from "./auth.module.css";

type AuthMode = "sign-in" | "sign-up";

export default function AuthPage() {
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [isError, setIsError] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  useEffect(() => {
    setMessage("");
    setIsError(false);
  }, [mode]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!email.trim() || !password.trim()) {
      setIsError(true);
      setMessage("Заполните email и пароль.");
      return;
    }

    setIsLoading(true);
    setIsError(false);
    setMessage("");

    if (mode === "sign-up") {
      const { error } = await supabase.auth.signUp({ email, password });

      if (error) {
        setIsError(true);
        setMessage(error.message);
      } else {
        setIsError(false);
        setMessage("Регистрация успешна. Проверь почту, если включено подтверждение email.");
      }
    } else {
      const { error } = await supabase.auth.signInWithPassword({ email, password });

      if (error) {
        setIsError(true);
        setMessage(error.message);
      } else {
        setIsError(false);
        setMessage("Вход выполнен.");
        router.push("/");
        router.refresh();
      }
    }

    setIsLoading(false);
  }

  return (
    <section className={styles.page}>
      <div className={styles.card}>
        <h2 className={styles.title}>Добро пожаловать!</h2>
        <p className={styles.description}>Войдите в свой аккаунт</p>

        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${mode === "sign-in" ? styles.tabActive : ""}`}
            onClick={() => setMode("sign-in")}
          >
            Вход
          </button>
          <button
            className={`${styles.tab} ${mode === "sign-up" ? styles.tabActive : ""}`}
            onClick={() => setMode("sign-up")}
          >
            Регистрация
          </button>
        </div>

        <form className={styles.form} onSubmit={handleSubmit}>
          <input
            type="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder="Email"
            autoComplete="email"
            className={styles.input}
          />
          <input
            type="password"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder="Пароль"
            autoComplete={mode === "sign-up" ? "new-password" : "current-password"}
            className={styles.input}
          />
          <button type="submit" className={styles.submitButton} disabled={isLoading}>
            {isLoading ? "Подождите..." : mode === "sign-up" ? "Создать аккаунт" : "Войти"}
          </button>
        </form>

        {message ? (
          <p className={`${styles.message} ${isError ? styles.messageError : styles.messageSuccess}`}>{message}</p>
        ) : null}
      </div>
    </section>
  );
}
