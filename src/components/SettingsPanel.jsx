import React, { useEffect, useState } from 'react'
import { useStore } from '../store.js'

export default function SettingsPanel(){
  const [open, setOpen] = useState(false)
  const [view, setView] = useState(null) // null | 'myself' | 'history'
  const setAvatar = useStore(s=>s.setUserAvatar)
  const user = useStore(s=>s.user)
  const points = useStore(s=>s.points)
  const streak = useStore(s=>s.streak)
  const messages = useStore(s=>s.messages)
  const loadHistory = useStore(s=>s.loadHistory)

  useEffect(()=>{
    if (open && view === 'history') {
      loadHistory()
    }
  }, [open, view])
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
          <div className="mt-3 border-t dark:border-zinc-700 pt-3 space-y-2">
            <button onClick={()=>{ setView('myself'); setOpen(false) }} className="w-full rounded-lg px-3 py-2 bg-brand-500 text-white hover:bg-brand-600">Myself</button>
            <button onClick={()=>{ setView('history'); setOpen(false) }} className="w-full rounded-lg px-3 py-2 bg-white dark:bg-zinc-800 hover:ring-2 ring-brand-300">History</button>
          </div>
          <p className="text-xs opacity-70 mt-3">More settings coming soon (font size, haptics, high-contrast).</p>
        </div>
      )}

      {/* Modal overlay */}
      {view && (
        <div className="fixed inset-0 z-20" aria-modal="true" role="dialog">
          <div className="absolute inset-0 bg-black/40" onClick={()=>setView(null)} />
          <div className="relative max-w-lg mx-auto mt-24 glass rounded-xl p-4 shadow-soft">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-lg font-semibold">{view === 'myself' ? 'My Profile' : 'Chat History'}</h2>
              <button onClick={()=>setView(null)} className="px-2 py-1 rounded-lg bg-white dark:bg-zinc-800">Close</button>
            </div>
            {view === 'myself' && (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="h-12 w-12 rounded-full bg-brand-500 text-white flex items-center justify-center text-xl uppercase">{(user.name||'You').slice(0,1)}</div>
                  <div>
                    <p className="font-semibold">{user.name}</p>
                    <p className="text-xs opacity-70">ID: {user.id}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="rounded-lg p-3 bg-white dark:bg-zinc-800">
                    <p className="text-xs opacity-70">Points</p>
                    <p className="text-xl font-bold">{points}</p>
                  </div>
                  <div className="rounded-lg p-3 bg-white dark:bg-zinc-800">
                    <p className="text-xs opacity-70">Streak</p>
                    <p className="text-xl font-bold">{streak} day{streak===1?'':'s'}</p>
                  </div>
                </div>
                <div className="text-xs opacity-70">Demo profile • avatar: {user.avatar}</div>
              </div>
            )}
            {view === 'history' && (
              <div className="max-h-[60vh] overflow-y-auto space-y-2">
                {messages.map(m => (
                  <div key={m.id} className={(m.from==='user' ? 'text-right' : 'text-left')}>
                    <div className={(m.from==='user' ? 'bg-brand-500 text-white' : 'bg-white dark:bg-zinc-800') + ' inline-block px-3 py-2 rounded-lg'}>
                      <span className="text-xs opacity-70 mr-2">{m.from==='user' ? 'You' : 'Navi'}:</span>
                      <span>{m.text}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
