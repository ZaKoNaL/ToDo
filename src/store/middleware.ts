import logger from "redux-logger";
import { thunk } from "redux-thunk";

export const getMiddlewares = () => {
  if (process.env.NODE_ENV === "development") {
    return [logger];
  }
  return [];
};