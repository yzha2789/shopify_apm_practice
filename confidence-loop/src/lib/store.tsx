import { createContext, useContext, useState, type ReactNode } from 'react';
import { defaultMerchantUpdates, type MerchantUpdate } from '../data/merchantUpdates';
import type { InsightConcern } from '../data/shopperConcerns';

const UPDATES_KEY = 'cl.merchantUpdates.v1';
const EVENTS_KEY = 'cl.demoEvents.v1';

function load<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}
function save(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage unavailable — state still works in memory */
  }
}

// One id per browser tab session, so repeated tab clicks are not counted as new shoppers.
const sessionId = (() => {
  try {
    let id = sessionStorage.getItem('cl.sessionId');
    if (!id) {
      id = `demo-${Math.random().toString(36).slice(2, 8)}`;
      sessionStorage.setItem('cl.sessionId', id);
    }
    return id;
  } catch {
    return 'demo-local';
  }
})();

export interface DemoEvent {
  sessionId: string;
  productId: string;
  concern: InsightConcern;
  recordedAt: string;
}

interface Store {
  merchantUpdates: Record<string, MerchantUpdate>;
  saveMerchantUpdate: (productId: string, u: Omit<MerchantUpdate, 'updatedAt'>) => void;
  demoEvents: DemoEvent[];
  recordConcern: (productId: string, concern: InsightConcern) => void;
  resetDemo: () => void;
}

const Ctx = createContext<Store | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [merchantUpdates, setUpdates] = useState(() => load(UPDATES_KEY, defaultMerchantUpdates));
  const [demoEvents, setEvents] = useState<DemoEvent[]>(() => load(EVENTS_KEY, []));

  const store: Store = {
    merchantUpdates,
    saveMerchantUpdate: (productId, u) => {
      const next = { ...merchantUpdates, [productId]: { ...u, updatedAt: new Date().toISOString() } };
      setUpdates(next);
      save(UPDATES_KEY, next);
    },
    demoEvents,
    recordConcern: (productId, concern) => {
      setEvents((prev) => {
        if (prev.some((e) => e.sessionId === sessionId && e.productId === productId && e.concern === concern)) return prev;
        const next = [...prev, { sessionId, productId, concern, recordedAt: new Date().toISOString() }];
        save(EVENTS_KEY, next);
        return next;
      });
    },
    resetDemo: () => {
      setUpdates(defaultMerchantUpdates);
      setEvents([]);
      save(UPDATES_KEY, defaultMerchantUpdates);
      save(EVENTS_KEY, []);
    },
  };
  return <Ctx.Provider value={store}>{children}</Ctx.Provider>;
}

export function useStore() {
  const s = useContext(Ctx);
  if (!s) throw new Error('useStore outside provider');
  return s;
}
