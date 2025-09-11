import React, { useEffect, useRef } from 'react'
import { useStore } from '../store.js'
import MessageBubble from './MessageBubble.jsx'

export default function ChatWindow(){
  const messages = useStore(s => s.messages)
  const ref = useRef(null)

  useEffect(() => {
    ref.current?.scrollTo({ top: ref.current.scrollHeight, behavior: 'smooth' })
  }, [messages])

  return (
    <div ref={ref} className="h-[54vh] sm:h-[60vh] md:h-[65vh] overflow-y-auto space-y-3 p-2" aria-live="polite" aria-label="Chat transcript">
      {messages.map(m => (
        <MessageBubble key={m.id} {...m} />
      ))}
    </div>
  )
}
