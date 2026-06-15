import { useEffect, useState } from "react";
import type { AppData } from "./types";

const KEY = "family-farm-data-v1";

const empty: AppData = { tasks: [], finance: [], harvests: [] };

function load(): AppData {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty;
    return { ...empty, ...JSON.parse(raw) };
  } catch {
    return empty;
  }
}

// localStorage に同期する単純なグローバルストア
let current = load();
const listeners = new Set<() => void>();

function notify() {
  localStorage.setItem(KEY, JSON.stringify(current));
  listeners.forEach((l) => l());
}

export function getData() {
  return current;
}

export function setData(updater: (d: AppData) => AppData) {
  current = updater(current);
  notify();
}

export function useData(): AppData {
  const [, force] = useState(0);
  useEffect(() => {
    const l = () => force((n) => n + 1);
    listeners.add(l);
    return () => {
      listeners.delete(l);
    };
  }, []);
  return current;
}

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
}
