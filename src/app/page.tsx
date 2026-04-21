"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Card from "@/components/Card";
import InputArea from "@/components/InputArea";
import { addCard, deleteCard, setData } from "@/store/reducers/cards";
import type { TCard } from "@/types/types";
import type { RootState } from "@/store/store";
import styles from "./page.module.css";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthProvider";

export default function Page() {
  const { user, loading: authLoading } = useAuth();
  const data = useSelector((state: RootState) => state.cards);
  const dispatch = useDispatch();
  
  const [inputCardNameValue, setInputCardNameValue] = useState("");
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    if (!user) return;
    async function fetchData() {
      setLoading(true);

      const { data: cards, error } = await supabase
        .from("cards")
        .select("id, title, created_at")
        .eq("user_id", user?.id)

        if (error) {
          console.error(error);
          setLoading(false);
          return;
        }

      const {data: tasks, error: tasksError} = await supabase
        .from("tasks")
        .select("*")
        .eq("user_id", user?.id)
        .order("position", { ascending: true })
        
      if (tasksError) {
        console.error(tasksError);
        setLoading(false);
        return;
      }
      const formatted: TCard[] = (cards || []).map((card) => ({
        id: card.id,
        title: card.title,
        tasks: tasks
          ?.filter((t) => t.card_id === card.id)
          .map((t) => ({
            id: t.id,
            text: t.text,
          })) || [],
      }))

      dispatch(setData(formatted));
      setLoading(false);
    }  
    fetchData()
  }, [user])
  
  async function handleAddCard() {
    if (!inputCardNameValue.trim() || !user) return;
    
    const newCard = {
      id: crypto.randomUUID(),
      user_id: user.id,
      title: inputCardNameValue
    };

    dispatch(addCard({...newCard, tasks: []}));
    setInputCardNameValue("");
    
    const { error } = await supabase.from("cards").insert(newCard);
    
    if (error) {
      console.error(error);
      dispatch(deleteCard(newCard.id))
    }
  }

  async function handleDeleteCard(cardId: string) {
    if (!user) return;

    dispatch(deleteCard(cardId));

    await supabase.from("tasks").delete().eq("card_id", cardId).eq("user_id", user.id);
    await supabase.from("cards").delete().eq("id", cardId).eq("user_id", user.id);
  }

  if (loading || authLoading) return <p className={styles.loading}>Загрузка...</p>;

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
          <div key={card.id} className="card-container">
            <Card 
              card={card}
              deleteCardFunc={() => handleDeleteCard(card.id)}
            />
          </div>
        ))
      }
      </div>
    </>);
}