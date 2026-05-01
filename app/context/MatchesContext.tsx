import { createContext, useContext, useState, ReactNode } from "react";

type User = {
  id: string;
  name: string;
  image: string;
};

type MatchesContextType = {
  matches: User[];
  addMatch: (user: User) => void;
};

const MatchesContext = createContext<MatchesContextType | undefined>(undefined);

export function MatchesProvider({ children }: { children: ReactNode }) {
  const [matches, setMatches] = useState<User[]>([]);

  const addMatch = (user: User) => {
    setMatches((prev) => {
      if (prev.find((m) => m.id === user.id)) return prev;
      return [...prev, user];
    });
  };

  return (
    <MatchesContext.Provider value={{ matches, addMatch }}>
      {children}
    </MatchesContext.Provider>
  );
}

export function useMatches() {
  const context = useContext(MatchesContext);
  if (!context) {
    throw new Error("useMatches must be used inside MatchesProvider");
  }
  return context;
}