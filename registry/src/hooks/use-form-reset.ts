"use client";

import * as React from "react";

function assignRef<T>(ref: React.Ref<T> | undefined, node: T | null) {
  if (typeof ref === "function") return ref(node);
  if (ref) ref.current = node;
}

// Restore the primitive's own defaults, including its visible state and hidden inputs.
// A canceled reset must not remount anything, and controlled values belong to the caller.
export function useFormReset<T extends HTMLElement>(
  controlled: boolean,
  forwardedRef?: React.Ref<T>,
  formId?: string,
) {
  const [key, reset] = React.useReducer((n: number) => n + 1, 0);
  const element = React.useRef<T | null>(null);
  const pendingReset = React.useRef<Event | null>(null);
  const ref = React.useCallback(
    (node: T | null) => {
      element.current = node;
      return assignRef(forwardedRef, node);
    },
    [forwardedRef],
  );

  React.useEffect(() => {
    const node = element.current;
    if (controlled || !node || formId === "") return;
    // A form associated by ID can mount or be replaced after this control.
    const target = formId === undefined ? node.closest("form") : node.getRootNode();
    if (!target) return;
    function restore(event: Event) {
      if (formId !== undefined && (event.target as HTMLFormElement).id !== formId) return;
      pendingReset.current = event;
      // React's onReset may cancel during bubbling, after this native listener.
      setTimeout(() => {
        if (!event.defaultPrevented && node?.isConnected) reset();
        else if (pendingReset.current === event) pendingReset.current = null;
      }, 0);
    }
    target.addEventListener("reset", restore, true);
    return () => {
      pendingReset.current = null;
      target.removeEventListener("reset", restore, true);
    };
  }, [controlled, formId, key]);

  return {
    key,
    ref: controlled ? forwardedRef : ref,
    isResetPending: () => pendingReset.current?.defaultPrevented === false,
  };
}
