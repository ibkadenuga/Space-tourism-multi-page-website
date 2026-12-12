"use client";
import { createContext, useState } from "react";

export const AppContext = createContext({});

export default function AppProvider({ children }) {
  const [isSidebar, setIsSidebar] = useState(false);
  return (
    <AppContext.Provider value={{ isSidebar, setIsSidebar }}>
      {children}
    </AppContext.Provider>
  );
}
