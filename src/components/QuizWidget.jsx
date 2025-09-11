import React, { useEffect, useRef, useState } from 'react'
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
  },
  {
    q: "What is a healthy sleep duration for most teens?",
    a: ["3–4 hours","5–6 hours","8–10 hours","12–14 hours"],
    correct: 2
  },
  {
    q: "Which habit best supports mental wellness?",
    a: ["Skipping meals","Regular physical activity","All‑nighters often","Constant multitasking"],
    correct: 1
  },
  {
    q: "A quick grounding technique is…",
    a: ["List 5‑4‑3‑2‑1 senses","Scroll social media","Ignore feelings","Drink more caffeine"],
    correct: 0
  },
  {
    q: "Hydration helps with…",
    a: ["Mood and focus","Nothing mental","Only muscles","Only skin"],
    correct: 0
  },
  {
    q: "When feeling overwhelmed, a helpful first step is…",
    a: ["Label the emotion","Suppress it","Blame others","Give up"],
    correct: 0
  },
  {
    q: "Which break strategy is best during study sessions?",
    a: ["No breaks at all","Pomodoro (25/5)","Breaks every 2 seconds","Only break at midnight"],
    correct: 1
  },
  {
    q: "Mindful breathing mainly helps by…",
    a: ["Activating parasympathetic system","Raising stress hormones","Stopping thoughts forever","Making you drowsy instantly"],
    correct: 0
  },
  {
    q: "Reaching out to a friend or helpline is…",
    a: ["A sign of weakness","Usually not allowed","A strong coping skill","Always unnecessary"],
    correct: 2
  }
]

export default function QuizWidget(){
  const addMessage = useStore(s=>s.addMessage)
  const awardPoints = useStore(s=>s.awardPoints)
  const [idx, setIdx] = useState(0)
  const [picked, setPicked] = useState(null)
  const [numCorrect, setNumCorrect] = useState(0)
  const done = idx >= questions.length
  const containerRef = useRef(null)

  function blastConfetti(){
    const host = containerRef.current
    if (!host) return
    const count = 80
    const colors = ['#FDE047','#60A5FA','#F472B6','#34D399','#F87171','#A78BFA']
    const rect = host.getBoundingClientRect()
    for (let i=0;i<count;i++){
      const piece = document.createElement('span')
      piece.style.position = 'fixed'
      piece.style.left = (rect.left + rect.width/2) + 'px'
      piece.style.top = (rect.top + 10) + 'px'
      piece.style.width = '8px'
      piece.style.height = '12px'
      piece.style.background = colors[Math.floor(Math.random()*colors.length)]
      piece.style.borderRadius = '2px'
      piece.style.pointerEvents = 'none'
      piece.style.transform = `translate(-50%, -50%) rotate(${Math.random()*360}deg)`
      document.body.appendChild(piece)
      const angle = (Math.random()*120 - 60) * (Math.PI/180)
      const velocity = 6 + Math.random()*6
      const dx = Math.cos(angle) * velocity
      const dy = Math.sin(angle) * velocity - 8
      const x0 = rect.left + rect.width/2
      const y0 = rect.top + 10
      const duration = 1200 + Math.random()*600
      const start = performance.now()
      function frame(t){
        const p = (t - start) / duration
        if (p >= 1){ piece.remove(); return }
        const gravity = 0.12
        const x = x0 + dx * (p*60)
        const y = y0 + (dy * (p*60)) + 0.5*gravity*(p*60)*(p*60)
        piece.style.transform = `translate(${x - x0}px, ${y - y0}px) rotate(${p*720}deg)`
        piece.style.opacity = String(1 - p)
        requestAnimationFrame(frame)
      }
      requestAnimationFrame(frame)
    }
  }

  useEffect(()=>{
    if (!done) return
    blastConfetti()
    if (numCorrect >= 2 && numCorrect <= 5) {
      addMessage({ from:'bot', type:'text', text:`Nice work! 🎉 You got ${numCorrect}/${questions.length} correct.` })
    } else {
      addMessage({ from:'bot', type:'text', text:`Quiz complete! You got ${numCorrect}/${questions.length} correct.` })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  if (done) return (
    <div ref={containerRef} className="glass rounded-xl p-4">
      <h3 className="font-semibold mb-2">Daily Quiz ✅</h3>
      <p className="text-sm mb-2">You got <span className="font-semibold">{numCorrect}</span> out of {questions.length} correct.</p>
      {numCorrect >= 2 && numCorrect <= 5 ? (
        <p className="text-sm">Celebration time! 🎉 Great effort—keep practicing!</p>
      ) : (
        <p className="text-sm">Awesome job! Aim higher tomorrow—you've got this. 💪</p>
      )}
    </div>
  )

  const q = questions[idx]
  function submit(){
    if (picked===null) return
    const correct = picked === q.correct
    awardPoints(correct ? 5 : 2)
    addMessage({ from:'bot', text: correct ? 'Correct! 🎉 +5 pts' : `Good try! Answer: ${q.a[q.correct]} • +2 pts` })
    if (correct) setNumCorrect(n=>n+1)
    setIdx(i=>i+1); setPicked(null)
  }

  return (
    <div ref={containerRef} className="glass rounded-xl p-4">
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
