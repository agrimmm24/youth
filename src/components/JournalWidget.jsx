import React, { useState } from 'react'
import { useStore } from '../store.js'

export default function JournalWidget(){
  const addMessage = useStore(s=>s.addMessage)
  const awardPoints = useStore(s=>s.awardPoints)
  const logMood = useStore(s=>s.logMood)
  const [text, setText] = useState('')
  const [mood, setMood] = useState('')

  function save(){
    if (!text.trim()) return
    addMessage({ from:'user', text:`📝 Journal: ${text.trim()}` })
    addMessage({ from:'bot', text:'Beautiful reflection. 💛 +6 pts' })
    awardPoints(6)
    
    // Log mood if selected
    if (mood) {
      logMood(mood, text.trim())
    }
    
    setText('')
    setMood('')
  }

  return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-2">Journaling Prompt</h3>
      <p className="text-sm mb-2">What's one win today, big or small?</p>
      
      <div className="mb-3">
        <label className="text-sm font-medium mb-1 block">How are you feeling?</label>
        <select 
          value={mood} 
          onChange={e => setMood(e.target.value)}
          className="w-full rounded-lg p-2 bg-white dark:bg-zinc-800 border border-gray-300 dark:border-zinc-600"
        >
          <option value="">Select mood (optional)</option>
          <option value="😊">😊 Happy</option>
          <option value="😌">😌 Calm</option>
          <option value="😔">😔 Sad</option>
          <option value="😰">😰 Anxious</option>
          <option value="😤">😤 Frustrated</option>
          <option value="😴">😴 Tired</option>
          <option value="🤔">🤔 Thoughtful</option>
          <option value="😌">😌 Grateful</option>
        </select>
      </div>
      
      <textarea aria-label="Journal input" className="w-full min-h-[90px] rounded-lg p-2 bg-white dark:bg-zinc-800" value={text} onChange={e=>setText(e.target.value)} placeholder="Type here…" />
      <button onClick={save} className="mt-2 w-full rounded-lg bg-brand-500 text-white py-2">Save Reflection</button>
    </div>
  )
}
