import React, { useState } from 'react'
import { useStore } from '../store.js'

export default function SettingsPanel(){
  const [open, setOpen] = useState(false)
  const setAvatar = useStore(s=>s.setUserAvatar)
  return (
    <div className="relative">
      <button className="px-3 py-1 rounded-lg bg-white dark:bg-zinc-800 shadow-soft" onClick={()=>setOpen(o=>!o)} aria-expanded={open} aria-controls="settings-menu">Settings</button>
      {open && (
        <div id="settings-menu" className="absolute right-0 mt-2 w-56 glass rounded-xl p-3 shadow-soft z-10">
          <p className="text-sm font-semibold mb-2">Choose Avatar</p>
          <div className="grid grid-cols-3 gap-2">
            {['smile','spark'].map(a=>(
              <button key={a} onClick={()=>setAvatar(a)} className="rounded-lg p-2 bg-white dark:bg-zinc-800 hover:ring-2 ring-brand-300">{a}</button>
            ))}
          </div>
          <p className="text-xs opacity-70 mt-3">More settings coming soon (font size, haptics, high-contrast).</p>
        </div>
      )}
    </div>
  )
}
