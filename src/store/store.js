import { configureStore } from "@reduxjs/toolkit"
import {
	// your code
} from "./reducers"
import { getMiddlewares } from "./middleware"

export function makeStore() {
	return configureStore({
		reducer: {
			// your code
		},
		devTools: process.env.NODE_ENV !== "production",
		middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(getMiddlewares())
	})
}

export const store = makeStore()
