import { createContext, useContext, useState, type ReactNode } from 'react';

/** The "persona" is a lens the user applies, never a hardcoded camp. */
interface TopicState {
  activeCamps: string[];
  toggleCamp: (id: string) => void;
  onlyCamp: (id: string) => void;
  clearCamps: () => void;
}

const Ctx = createContext<TopicState | null>(null);

export function TopicProvider({ children }: { children: ReactNode }) {
  const [activeCamps, setActiveCamps] = useState<string[]>([]);

  const value: TopicState = {
    activeCamps,
    toggleCamp: (id) =>
      setActiveCamps((prev) =>
        prev.includes(id) ? prev.filter((c) => c !== id) : [...prev, id],
      ),
    onlyCamp: (id) => setActiveCamps((prev) => (prev.length === 1 && prev[0] === id ? [] : [id])),
    clearCamps: () => setActiveCamps([]),
  };

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useTopicState(): TopicState {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error('useTopicState must be used inside TopicProvider');
  return ctx;
}
