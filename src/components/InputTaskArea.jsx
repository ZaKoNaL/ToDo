"use client";
import { Input, Button } from "antd";

export default function InputArea ({title="Default title", inputValue, addItem, setInputValue}) {
    return(
        <>
            <h1>{title}</h1>
            <div className="input-area">
                <Input
                maxLength={200}
                type="text"
                placeholder="Введите текст"
                value={inputValue}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
                onChange={(e) => setInputValue(e.target.value)}
                />
                <Button className="add-button" onClick={addItem}>
                Добавить задачу
                </Button>
            </div>
        </>
    )
}