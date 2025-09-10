import React, { useEffect, useRef, useState } from 'react'
import { useStore } from '../store.js'

export default function BreathWidget(){
  const awardPoints = useStore(s=>s.awardPoints)
  const [phase, setPhase] = useState('Ready')
  const [running, setRunning] = useState(false)
  const [count, setCount] = useState(0)
  const timer = useRef(null)

  useEffect(()=>{
    return () => clearInterval(timer.current)
  }, [])

  function start(){
    setRunning(true)
    setPhase('Inhale'); setCount(4)
    timer.current = setInterval(()=>{
      setCount(c=>{
        if (c>1) return c-1
        setPhase(p=> p==='Inhale' ? (setCount(4), 'Hold') : p==='Hold' ? (setCount(4), 'Exhale') : (setCount(4), 'Inhale'))
        return 4
      })
    }, 1000)
    setTimeout(()=>{
      clearInterval(timer.current); setRunning(false); setPhase('Complete')
      awardPoints(8)
    }, 60*1000)
  }

  return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-2">1‑Minute Box Breathing</h3>
      <div className="flex items-center justify-center my-3">
        <div className="relative w-36 h-36">
          <div className="absolute inset-0 rounded-full border-4 border-brand-300 animate-pulse"></div>
          <div className="absolute inset-2 rounded-full border-4 border-brand-500" style={{transform:`scale(${phase==='Inhale'?1.05:phase==='Exhale'?0.95:1})`, transition:'transform 1s ease-in-out'}}></div>
        </div>
      </div>
      <div className="text-center text-lg font-semibold">{phase} {running && <span>• {count}s</span>}</div>
      {!running ? (
        <button onClick={start} className="mt-3 w-full rounded-lg bg-brand-500 text-white py-2" aria-label="Start breathing exercise">Start 1‑min</button>
      ) : (
        <button onClick={()=>{ clearInterval(timer.current); setRunning(false); setPhase('Stopped') }} className="mt-3 w-full rounded-lg bg-zinc-200 dark:bg-zinc-700 py-2">Stop</button>
      )}
    </div>
  )
}
