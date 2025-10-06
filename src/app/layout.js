"use client";
import "./globals.css";
import { Provider } from "react-redux";
import { store } from "@/store";

export default function RootLayout({ children }) {
  return (
    <Provider store={store}>
      <html lang="ru">
        <body>{children}</body>
      </html>
    </Provider>
  );
}