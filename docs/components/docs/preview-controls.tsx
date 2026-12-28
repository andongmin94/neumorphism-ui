"use client";

import { useSyncExternalStore, type ReactNode } from "react";

const subscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;

export function useHydrated() {
  return useSyncExternalStore(subscribe, clientReady, serverReady);
}

// A native input can change before its React handler exists. Keep links and
// exact-data disclosures usable while the page is still hydrating.
export function PreviewControls({ children }: { children: ReactNode }) {
  const ready = useHydrated();

  return (
    <fieldset className="contents" disabled={!ready}>
      {children}
    </fieldset>
  );
}
