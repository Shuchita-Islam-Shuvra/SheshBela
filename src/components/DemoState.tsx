"use client";

import { createContext, useContext, useMemo, useState, type ReactNode } from "react";

/*
 * Shared, in-memory state for the guided demo, so that what the owner does on
 * one screen shows up on the next (for example accepted discounts appear on the
 * risk list and in today's impact). It lives only in this browser tab: nothing
 * is stored on a server or sent anywhere. Reloading the page resets it.
 */

export type Decision = "accepted" | "ignored";
export type Route = "deal" | "donate" | "keep";
export type ShopType = "bakery" | "sweets" | "fresh" | "chain";

export type PriceChoice = { decision: Decision; start: number; discount: number };

type State = {
  shopType: ShopType;
  setupDone: boolean;
  plan: Record<string, Decision>;
  price: Record<string, PriceChoice>;
  route: Record<string, Route>;
  dealPosted: boolean;
  pickupRequested: boolean;
};

const initial: State = {
  shopType: "bakery",
  setupDone: false,
  plan: {},
  price: {},
  route: {
    roshogolla: "deal",
    kalojam: "deal",
    bread: "deal",
    "black-forest": "deal",
    "cream-roll": "deal",
    "veg-roll": "donate",
    "chicken-patty": "donate",
  },
  dealPosted: false,
  pickupRequested: false,
};

type Ctx = State & {
  set: <K extends keyof State>(key: K, value: State[K]) => void;
  setPlan: (id: string, d: Decision | null) => void;
  setPrice: (id: string, c: PriceChoice | null) => void;
  setRoute: (id: string, r: Route) => void;
  reset: () => void;
};

const DemoCtx = createContext<Ctx | null>(null);

function without<T>(rec: Record<string, T>, id: string) {
  const next = { ...rec };
  delete next[id];
  return next;
}

export function DemoStateProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<State>(initial);

  const value = useMemo<Ctx>(
    () => ({
      ...state,
      set: (key, v) => setState((s) => ({ ...s, [key]: v })),
      setPlan: (id, d) =>
        setState((s) => ({ ...s, plan: d ? { ...s.plan, [id]: d } : without(s.plan, id) })),
      setPrice: (id, c) =>
        setState((s) => ({ ...s, price: c ? { ...s.price, [id]: c } : without(s.price, id) })),
      setRoute: (id, r) => setState((s) => ({ ...s, route: { ...s.route, [id]: r } })),
      reset: () => setState(initial),
    }),
    [state],
  );

  return <DemoCtx.Provider value={value}>{children}</DemoCtx.Provider>;
}

export function useDemo(): Ctx {
  const ctx = useContext(DemoCtx);
  if (!ctx) throw new Error("useDemo must be used inside DemoStateProvider");
  return ctx;
}
