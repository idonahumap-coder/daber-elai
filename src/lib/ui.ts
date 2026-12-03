import { useSyncExternalStore } from 'react'
import type { Extracted, World } from './types'

interface UI {
  openTaskId: string | null
  newTask: boolean
  worldFilter: 'all' | World
  extraction: { items: Extracted[]; transcript: string } | null
  extracting: boolean
}
let ui: UI = { openTaskId: null, newTask: false, worldFilter: 'all', extraction: null, extracting: false }
const ls = new Set<() => void>()
export function setUI(p: Partial<UI>) {
  ui = { ...ui, ...p }
  ls.forEach((l) => l())
}
export const getUI = () => ui
export function useUI<T>(sel: (u: UI) => T): T {
  return useSyncExternalStore((cb) => { ls.add(cb); return () => ls.delete(cb) }, () => sel(ui))
}
