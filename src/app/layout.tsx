"use client";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "@/store";
import styles from "./layout.module.css";
import Header from "@/components/Header"
import { AuthProvider } from "@/context/AuthProvider";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ru">
      <body>
        <AuthProvider>
          <Provider store={store}>
          <Header />
            <main className={styles.main}>{children}</main>
          </Provider>
        </AuthProvider>
      </body>
    </html>
  );
}