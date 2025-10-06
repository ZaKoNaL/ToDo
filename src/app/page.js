"use client";
import { useState, useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import Card from "@/components/Card";
import InputArea from "@/components/InputArea";
import patternTaskListsData from "@/app/patternTaskListsData.json";
import { addCard, deleteCard, setData } from "@/store/reducers/cards";

export default function Page() {

  const data = useSelector(state => state.cards);
  const dispatch = useDispatch();

  function parseData() {
    const saved = JSON.parse(localStorage.getItem("data")) || patternTaskListsData;
    dispatch(setData(saved));   
  };  
  function saveData() {
    localStorage.setItem("data", JSON.stringify(data))    
  };

  useEffect(parseData, []);
  useEffect(saveData, [data]);

  
  const [inputCardNameValue, setInputCardNameValue] = useState("");
  
  function HandleAddCard(){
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
        className="input-card-area"
        inputValue={inputCardNameValue}
        setInputValue={setInputCardNameValue}
        addItem={HandleAddCard}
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
              card={card}
              deleteCardFunc={() => dispatch(deleteCard(card.id))}
            />
          {/* <Card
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
            }}/> */}
          </div>
        ))
      }
      </div>
    </>);
}