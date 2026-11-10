import { scopedThreadKey } from "@t3tools/client-runtime/environment";
import type { ScopedThreadRef } from "@t3tools/contracts";
import { create } from "zustand";

interface TranscriptModeStoreState {
  /** Threads showing every tool call and output. In memory only, so a reload turns it off. */
  byThreadKey: Record<string, true>;
  toggle: (threadKey: string) => void;
  removeThread: (ref: ScopedThreadRef) => void;
}

function withoutKey(record: Record<string, true>, key: string): Record<string, true> {
  if (!(key in record)) return record;
  const { [key]: _removed, ...rest } = record;
  return rest;
}

export const useTranscriptModeStore = create<TranscriptModeStoreState>()((set) => ({
  byThreadKey: {},
  toggle: (threadKey) =>
    set((state) => ({
      byThreadKey:
        state.byThreadKey[threadKey] === true
          ? withoutKey(state.byThreadKey, threadKey)
          : { ...state.byThreadKey, [threadKey]: true },
    })),
  removeThread: (ref) =>
    set((state) => ({ byThreadKey: withoutKey(state.byThreadKey, scopedThreadKey(ref)) })),
}));

export function useTranscriptMode(threadKey: string | null): boolean {
  return useTranscriptModeStore((state) =>
    threadKey === null ? false : state.byThreadKey[threadKey] === true,
  );
}

export function toggleTranscriptMode(threadKey: string): void {
  useTranscriptModeStore.getState().toggle(threadKey);
}
