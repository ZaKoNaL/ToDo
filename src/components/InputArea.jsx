"use client";
import { Input, Button } from "antd";

export default function InputArea ({inputValue,
                                    addItem,
                                    setInputValue, 
                                    buttonText = "buttonText", 
                                    placeholder="Введите текст",
                                    className = "input-area"
                                }) {
    return(
        <>
            <div className={className}>
                <Input
                maxLength={200}
                type="text"
                placeholder={placeholder}
                value={inputValue}
                onKeyDown={(e) => e.key === "Enter" && addItem()}
                onChange={(e) => setInputValue(e.target.value)}
                />
                <Button className="add-button" onClick={addItem}>
                {buttonText}
                </Button>
            </div>
        </>
    )
}