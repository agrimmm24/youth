import React from 'react'
import { useStore } from '../store.js'

export default function ThemeSwitcher(){
  const theme = useStore(s => s.theme)
  const setTheme = useStore(s => s.setTheme)
  return (
    <div className="inline-flex gap-1 bg-white dark:bg-zinc-800 rounded-xl p-1 shadow-soft" role="group" aria-label="Theme switcher">
      {['bubble','light','dark'].map(t=> (
        <button key={t} onClick={()=>setTheme(t)} className={"px-3 py-1 rounded-lg text-sm " + (theme===t ? "bg-brand-500 text-white" : "hover:bg-zinc-100 dark:hover:bg-zinc-700")}>
          {t}
        </button>
      ))}
    </div>
  )
}
