"use client";

import { useSyncExternalStore } from "react";

// The page is prerendered, so the build year is the server value; the
// visitor's clock takes over on load, keeping the copyright current between
// deploys.
const noop = () => () => {};

export default function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(noop, () => new Date().getFullYear(), () => fallback);
  return <>{year}</>;
}
