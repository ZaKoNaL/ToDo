import { configureStore } from "@reduxjs/toolkit";
import reducers  from "./reducers";
import { getMiddlewares } from "./middleware";

export function makeStore() {
	return configureStore({
		reducer: reducers,
		devTools: process.env.NODE_ENV !== "production",
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(getMiddlewares())
	})
};

export const store = makeStore();
export type RootState = ReturnType<typeof store.getState>;