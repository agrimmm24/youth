import React from 'react'
import Avatar from './Avatar.jsx'
import { cn } from '../utils.js'

export default function MessageBubble({ from='bot', text='', gifUrl, emoji }){
  const isUser = from === 'user'
  return (
    <div className={cn('flex gap-2 items-start', isUser ? 'justify-end' : 'justify-start')}>
      {!isUser && <Avatar who="spark" />}
      <div className={cn('max-w-[80%] rounded-2xl p-3 shadow-soft', isUser ? 'bg-brand-500 text-white rounded-br-sm' : 'bg-white dark:bg-zinc-800 rounded-bl-sm')} role="group">
        {text && <p className="whitespace-pre-wrap leading-relaxed">{text}</p>}
        {emoji && <div className="text-2xl mt-1">{emoji}</div>}
        {gifUrl && (
          <div className="mt-2">
            <img src={gifUrl} alt="GIF" className="rounded-xl max-h-56 object-cover" />
          </div>
        )}
      </div>
      {isUser && <Avatar who="smile" />}
    </div>
  )
}
