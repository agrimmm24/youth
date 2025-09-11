import React from 'react'
import { useStore } from '../store.js'

export default function GamificationHUD(){
  const points = useStore(s => s.points)
  const streak = useStore(s => s.streak)
  return (
    <div className="glass rounded-xl p-3 mb-4 flex items-center justify-between flex-wrap gap-2">
      <div className="flex items-center gap-2">
        <span role="img" aria-label="sparkles">✨</span>
        <span className="font-semibold">Points:</span> {points}
      </div>
      <div className="flex items-center gap-2">
        <span role="img" aria-label="fire">🔥</span>
        <span className="font-semibold">Streak:</span> {streak} day{streak===1?'':'s'}
      </div>
      <div className="text-xs opacity-70 w-full sm:w-auto">Earn points by chatting, journaling, quizzes, & breathing breaks.</div>
    </div>
  )
}
