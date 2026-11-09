import { scopedThreadKey } from "@t3tools/client-runtime/environment";
import type { ScopedThreadRef } from "@t3tools/contracts";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";

import { resolveStorage } from "./lib/storage";

interface ShowThinkingStoreState {
  /** Threads that show thinking inline. Absent means off. */
  byThreadKey: Record<string, true>;
  setShowThinking: (ref: ScopedThreadRef, show: boolean) => void;
  removeThread: (ref: ScopedThreadRef) => void;
}

function withoutKey(record: Record<string, true>, key: string): Record<string, true> {
  if (!(key in record)) return record;
  const { [key]: _removed, ...rest } = record;
  return rest;
}

export const useShowThinkingStore = create<ShowThinkingStoreState>()(
  persist(
    (set) => ({
      byThreadKey: {},
      setShowThinking: (ref, show) =>
        set((state) => {
          const key = scopedThreadKey(ref);
          return {
            byThreadKey: show
              ? { ...state.byThreadKey, [key]: true }
              : withoutKey(state.byThreadKey, key),
          };
        }),
      removeThread: (ref) =>
        set((state) => ({ byThreadKey: withoutKey(state.byThreadKey, scopedThreadKey(ref)) })),
    }),
    {
      name: "t3code:show-thinking:v1",
      storage: createJSONStorage(() =>
        resolveStorage(typeof window !== "undefined" ? window.localStorage : undefined),
      ),
      partialize: (state) => ({ byThreadKey: state.byThreadKey }),
    },
  ),
);

export function useShowThinking(threadKey: string): boolean {
  return useShowThinkingStore((state) => state.byThreadKey[threadKey] === true);
}
