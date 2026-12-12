import { useSyncExternalStore } from 'react'

/**
 * The current time as a value that is stable within a render and refreshed on
 * a timer.
 *
 * Reading `Date.now()` while rendering is impure: it answers differently on
 * every re-render, so anything derived from it (an "overdue" label, "is this
 * date still ahead") can change without the props or state changing, and
 * React is free to treat such a render as replayable. Subscribing to a clock
 * instead keeps the derivation honest — the value only moves when the store
 * says it did, and every subscriber moves together.
 *
 * One interval is shared by every caller and only runs while something is
 * subscribed, so a table of rows costs a single timer rather than one each.
 */

/** Everything reading this is at minute granularity or coarser, so half a minute is plenty. */
const TICK_MS = 30_000

let now = Date.now()
let timer: ReturnType<typeof setInterval> | null = null
const listeners = new Set<() => void>()

function subscribe(onStoreChange: () => void): () => void {
  listeners.add(onStoreChange)
  if (!timer) {
    // The clock stopped while nothing was subscribed, so it may be far behind.
    // React re-reads the snapshot after subscribing and picks this up.
    now = Date.now()
    timer = setInterval(() => {
      now = Date.now()
      for (const listener of listeners) listener()
    }, TICK_MS)
  }
  return () => {
    listeners.delete(onStoreChange)
    if (listeners.size === 0 && timer) {
      clearInterval(timer)
      timer = null
    }
  }
}

const getSnapshot = () => now

export function useNow(): number {
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot)
}
