import { useSyncExternalStore } from "react";

const minute = 60_000;

function subscribe(onChange: () => void) {
  const timer = setInterval(onChange, 1_000);
  return () => clearInterval(timer);
}

/** Rounded to the minute, so the snapshot stays stable between ticks. */
const getSnapshot = () => Math.floor(Date.now() / minute) * minute;

/**
 * The visitor's current time, or null while the page is prerendered and hydrated. The HTML is built ahead of time,
 * in another time zone, so the time only appears once the page runs in the visitor's browser.
 */
export function useClock() {
  return useSyncExternalStore(subscribe, getSnapshot, () => null);
}
