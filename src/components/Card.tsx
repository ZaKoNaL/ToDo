"use client"
import { useDispatch } from "react-redux";
import { useState } from "react";
import InputArea from "@/components/InputArea";
import TaskList from "@/components/TaskList";
import { Button } from "antd";
import { CloseOutlined } from "@ant-design/icons";
import { addTask, deleteTask, moveTask } from "@/store/reducers/cards";
import type { TCard, TTask } from "@/types/types";
import { supabase } from "@/lib/supabaseClient";
import { useAuth } from "@/context/AuthProvider";

interface Props {
  card: TCard;
  deleteCardFunc: () => void;
}
export default function Card({ card, deleteCardFunc }: Props) {

  const { user } = useAuth();
  const dispatch = useDispatch();
  const [inputValue, setInputValue] = useState("");

  const HandleAddTask = async () => {
    if (!inputValue.trim() || !user) return;

    const newTask = {
      id: crypto.randomUUID(),
      text: inputValue,
      card_id: card.id,
      user_id: user.id,
      position: card.tasks.length
    };
    
    const taskForRedux: TTask = {
      id: newTask.id,
      text: newTask.text,
      position: newTask.position
    }
    
    dispatch(addTask({ cardId: card.id, task: taskForRedux }));
    
    const { error } = await supabase
    .from("tasks")
    .insert(newTask);
    
    if (error) {
      console.error(error);
      deleteTaskByID(taskForRedux.id)
      return
    }
    setInputValue("");
  };

  const deleteTaskByID = async (taskId: string) => {
    if (!user) return;

    dispatch(deleteTask({cardId: card.id, taskId }))

    const { error } = await supabase
      .from("tasks")
      .delete()
      .eq("id", taskId)
      .eq("user_id", user.id)

    if (error) {
      console.error(error)
    }
  };

  async function syncTasks(updatedTasks: TTask[]) {
    if (!user) return;

    const payload = updatedTasks.map((task, index) => ({
      id: task.id,
      text: task.text,
      position: index,
      user_id: user.id,
      card_id: card.id
    }))

    const { error } = await supabase
      .from("tasks")
      .upsert(payload, { onConflict: "id" });
    
      if (error) {
        console.error("UPSERT ERROR:", error)
      }
  }

  const moveTaskUp = async (index: number) => {
    if (index === 0) return;

    const updatedTasks = [...card.tasks];
    const [moved] = updatedTasks.splice(index, 1);
    updatedTasks.splice(index - 1, 0, moved);

    dispatch(moveTask({ cardId: card.id, fromIndex: index, toIndex: index - 1 }));

    await syncTasks(updatedTasks);
  };

  const moveTaskDown = async (index: number) => {
    if (index >= card.tasks.length - 1) return;

    const updatedTasks = [...card.tasks];
    const [moved] = updatedTasks.splice(index, 1);
    updatedTasks.splice(index + 1, 0, moved);

    dispatch(moveTask({ cardId: card.id, fromIndex: index, toIndex: index + 1 }));

    await syncTasks(updatedTasks);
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