"use client";
import { useState, useEffect } from "react";
import ToDoListCard from "@/components/ToDoListCard";
import patternTaskListsData from "@/app/patternTaskListsData.json";


export default function Page() {
  const emptyPattern = [{title: "Загрузка данных...", tasks: []}];  
  
  const [data, setData] = useState(emptyPattern);

  function parseData() {
    const saved = JSON.parse(localStorage.getItem("data")) || patternTaskListsData;
    setData(saved);
  }
  
  function saveData() {
    localStorage.setItem("data", JSON.stringify(data))    
  }

  useEffect(parseData, []);
  useEffect(saveData, [data]);

  return (
    <>
      {
        data.map((card, index) => (
          <div className="card-container">
          <ToDoListCard 
            key={index}
            title={card.title}
            tasksList={card.tasks}
            setTasksList={(newTasks) => {
              setData(prevData => prevData.map((prevCard, prevIndex) =>
                prevIndex === index ? {...prevCard, tasks: newTasks } : prevCard)
              )
            }}/>
          </div>
        ))
      }
    </>);
}