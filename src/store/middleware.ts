import logger from "redux-logger";

export const getMiddlewares = () => {
  if (process.env.NODE_ENV === "development") {
    return [logger];
  }
  return [];
};