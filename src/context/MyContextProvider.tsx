import { createContext, useState, ReactNode } from "react";

export const MyContext = createContext<{ data: string; setData: (value: string) => void } | null>(null);

export function MyContextProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState("Hello");

  return (
    <MyContext.Provider value={{ data, setData }}>
      {children}
    </MyContext.Provider>
  );
}