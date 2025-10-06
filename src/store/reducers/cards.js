import { createSlice } from "@reduxjs/toolkit";

const initialState = [
	{
		id: "pattern",
		title: "Загрузка данных...",
		tasks: []
	}
];

export const cardsSlice = createSlice({
	name: "cards",
	initialState,
	reducers: {
		setData: (_, action) => {
			return action.payload;
		},
		addCard: (state, action) => {
			state.push(action.payload);
		},
		deleteCard: (state, action) => {
			return state.filter(card => card.id !== action.payload);
		},
		addTask: (state, action) => {
			const { cardId, task } = action.payload;
			const card = state.find(c => c.id === cardId);
			card.tasks.push(task);
		},
		deleteTask: (state, action) => {
			const { cardId, taskId } = action.payload;
			const card = state.find(c => c.id === cardId);
			card.tasks = card.tasks.filter(t => t.id !== taskId);
   		},
		moveTask: (state, action) => {
			const { cardId, fromIndex, toIndex } = action.payload;
			const card = state.find(c => c.id === cardId);
			const tasks = card.tasks;
			const [moved] = tasks.splice(fromIndex, 1);
			tasks.splice(toIndex, 0, moved);
		}	
	}
});

export const { addCard, deleteCard, addTask, deleteTask, moveTask, setData } = cardsSlice.actions;

export const cardsReducer = cardsSlice.reducer;