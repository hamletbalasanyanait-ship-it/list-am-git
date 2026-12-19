import { createContext, useContext, useState } from "react";

const LikeContext = createContext();

export function LikeProvider({ children }) {
  const [count, setCount] = useState(0);
  return (
    <LikeContext.Provider value={{ count, setCount }}>
      {children}
    </LikeContext.Provider>
  );
}

export const useLikes = () => useContext(LikeContext);