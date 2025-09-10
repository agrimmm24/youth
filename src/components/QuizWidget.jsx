import React, { useState } from 'react'
import { useStore } from '../store.js'

const questions = [
  {
    q: "Which breathing pattern calms your nervous system?",
    a: ["Rapid chest breaths","Box breathing (4‑4‑4‑4)","Holding breath for 30s","Random bursts"],
    correct: 1
  },
  {
    q: "Which is best for journaling?",
    a: ["Write 2 pages daily","Only when stressed","Never journal","Once per year"],
    correct: 0
  }
]

export default function QuizWidget(){
  const addMessage = useStore(s=>s.addMessage)
  const awardPoints = useStore(s=>s.awardPoints)
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const done = idx >= questions.length

  if (done) return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-2">Daily Quiz ✅</h3>
      <p className="text-sm">Nice! You finished today’s quiz. Come back tomorrow for new ones.</p>
    </div>
  )

  const q = questions[idx]
  function submit(){
    if (picked===null) return
    const correct = picked === q.correct
    awardPoints(correct ? 5 : 2)
    addMessage({ from:'bot', text: correct ? 'Correct! 🎉 +5 pts' : `Good try! Answer: ${q.a[q.correct]} • +2 pts` })
    setIdx(i=>i+1); setPicked(null)
  }

  return (
    <div className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-2">Quick Quiz</h3>
      <p className="mb-2">{q.q}</p>
      <div className="grid gap-2">
        {q.a.map((opt,i)=>(
          <label key={i} className={"flex items-center gap-2 p-2 rounded-lg border cursor-pointer " + (picked===i ? "border-brand-400 ring-2 ring-brand-200" : "border-transparent hover:bg-zinc-100 dark:hover:bg-zinc-800")}>
            <input type="radio" name="quiz" className="sr-only" checked={picked===i} onChange={()=>setPicked(i)} />
            <span>{opt}</span>
          </label>
        ))}
      </div>
      <button onClick={submit} className="mt-3 w-full rounded-lg bg-brand-500 text-white py-2">Submit</button>
    </div>
  )
}
