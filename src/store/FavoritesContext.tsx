import { createContext, useCallback, useContext, useMemo, type ReactNode } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';

interface FavoritesApi {
  ids: string[];
  has: (id: string) => boolean;
  toggle: (id: string) => boolean;
}

const FavCtx = createContext<FavoritesApi | null>(null);

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [ids, setIds] = useLocalStorage<string[]>('ou.favorites.v1', []);

  const has = useCallback((id: string) => ids.includes(id), [ids]);
  /** Возвращает true, если товар добавлен */
  const toggle = useCallback(
    (id: string) => {
      const adding = !ids.includes(id);
      setIds(adding ? [...ids, id] : ids.filter((x) => x !== id));
      return adding;
    },
    [ids, setIds],
  );

  const value = useMemo(() => ({ ids, has, toggle }), [ids, has, toggle]);
  return <FavCtx.Provider value={value}>{children}</FavCtx.Provider>;
}

export function useFavorites() {
  const ctx = useContext(FavCtx);
  if (!ctx) throw new Error('useFavorites must be used inside FavoritesProvider');
  return ctx;
}
