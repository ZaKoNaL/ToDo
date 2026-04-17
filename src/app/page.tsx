"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Card from "@/components/Card";
import InputArea from "@/components/InputArea";
import patternTaskListsData from "@/app/patternTaskListsData.json";
import { addCard, deleteCard, setData } from "@/store/reducers/cards";
import type { TCard } from "@/types/types";
import type { RootState } from "@/store/store";
import styles from "./page.module.css";

export default function Page() {
  const STORAGE_KEY = "data";

  const data = useSelector((state: RootState) => state.cards);
  const dispatch = useDispatch();

  function parseData() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const parsed = raw ? (JSON.parse(raw) as TCard[]) : patternTaskListsData;
      dispatch(setData(parsed));
    } catch {
      dispatch(setData(patternTaskListsData));
    }
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  useEffect(parseData, []);
  useEffect(saveData, [data]);

  
  const [inputCardNameValue, setInputCardNameValue] = useState("");
  
  function handleAddCard() {
    if (!inputCardNameValue.trim()) return;
    const newCard = {
      id: Date.now().toString(),
      title: inputCardNameValue,
      tasks: []
    };
    dispatch(addCard(newCard));
    setInputCardNameValue("");
  }


  return (
    <>
      <InputArea
        className={styles.inputCardArea}
        inputValue={inputCardNameValue}
        setInputValue={setInputCardNameValue}
        addItem={handleAddCard}
        buttonText="Добавить список"
        placeholder="Название списка"
        />
      <div className={styles.board}>
      {
        data.map((card) => (
          <div
            key={card.id}
            className="card-container">
            <Card 
              card={card}
              deleteCardFunc={() => dispatch(deleteCard(card.id))}
            />
          </div>
        ))
      }
      </div>
    </>);
}