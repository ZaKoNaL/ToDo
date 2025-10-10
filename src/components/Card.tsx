"use client"
import { useDispatch } from "react-redux";
import { useState } from "react";
import InputArea from "@/components/InputArea";
import TaskList from "@/components/TaskList";
import { Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { addTask, deleteTask, moveTask } from "@/store/reducers/cards";
import type { TTask, TCard } from "@/types/types";

interface Props {
  card: TCard;
  deleteCardFunc: () => void;
}
export default function Card({ card, deleteCardFunc }: Props) {

  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");

  const HandleAddTask = () => {
    if (!inputValue.trim()) return;
    const newTask = {
      id: crypto.randomUUID(),
      text: inputValue
    };
    dispatch(addTask({ cardId: card.id, task: newTask }));
    setInputValue("");
  };

  const deleteTaskByID = (taskId: string) => {
    dispatch(deleteTask({cardId: card.id, taskId }))
  };

  const moveTaskUp = (index: number) => {
    if (index > 0) {
      dispatch(moveTask({ cardId: card.id, fromIndex: index, toIndex: index - 1 }));
    }
  };

  const moveTaskDown = (index: number) => {
    if (index < card.tasks.length - 1) {
      dispatch(moveTask({ cardId: card.id, fromIndex: index, toIndex: index + 1 }));
    }
  };

    return(<>
        <div className="to-do-list">
            <h1>{card.title}</h1>
            <Button
              className="delete-card-btn"
              icon={<CloseOutlined />}
              onClick={deleteCardFunc}/>
            <InputArea
              inputValue={inputValue}
              addItem={HandleAddTask}
              setInputValue={setInputValue}
              buttonText="Добавить задачу"
            />
            
            <TaskList
              tasks={card.tasks}
              deleteTask={deleteTaskByID}
              moveTaskUp={moveTaskUp}
              moveTaskDown={moveTaskDown}/>
        </div>
    </>)
}