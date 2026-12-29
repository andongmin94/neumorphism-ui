import type * as React from "react";

// A composition key can otherwise submit the form or clear the whole search, including committed text.
export function guardInputComposition(event: React.KeyboardEvent<HTMLInputElement>) {
  if (!event.nativeEvent.isComposing && event.nativeEvent.keyCode !== 229) return;
  if (event.key === "Enter" || (event.key === "Escape" && event.currentTarget.type === "search")) {
    event.preventDefault();
  }
}
