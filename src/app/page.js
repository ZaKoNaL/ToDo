"use client";
import { useState, useEffect } from "react";
import Card from "@/components/Card";
import patternTaskListsData from "@/app/patternTaskListsData.json";
import InputArea from "@/components/InputArea";

export default function Page() {
  
  const [data, setData] = useState( [{id: "pattern",
                                      title: "Загрузка данных...",
                                      tasks: []}]);

  function parseData() {
    const saved = JSON.parse(localStorage.getItem("data")) || patternTaskListsData;
    setData(saved);
  }
  
  function saveData() {
    localStorage.setItem("data", JSON.stringify(data))    
  }

  useEffect(parseData, []);
  useEffect(saveData, [data]);
  
  const [inputCardNameValue, setInputCardNameValue] = useState("");
  
  function addCard(){
    const uniqueId = Date.now().toString();
    const newCard = { id: uniqueId, title: inputCardNameValue, tasks: [] }
    setData(prevData => [...prevData, newCard])
    setInputCardNameValue("")
  }


  return (
    <>
      <InputArea
        className="input-card-area"
        inputValue={inputCardNameValue}
        setInputValue={setInputCardNameValue}
        addItem={addCard}
        buttonText="Добавить список"
        placeholder="Название списка"
        />
      <div className="board">
      {
        data.map((card, index) => (
          <div
            key={card.id}
            className="card-container">
          <Card
            title={card.title}
            tasksList={card.tasks}
            setTasksList={(newTasks) => {
              setData(prevData => prevData.map((prevCard, prevIndex) =>
                prevIndex === index ? {...prevCard, tasks: newTasks } : prevCard)
              )
            }}
            deleteCardFunction={() => {
              setData(prevData => prevData.filter((_, prevIndex) => 
                prevIndex !== index))
            }}/>
          </div>
        ))
      }
      </div>
    </>);
}