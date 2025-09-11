import React, { useState } from 'react'
import { useStore } from '../store.js'
import { sampleEmojis, gifSuggestions } from '../utils.js'

export default function Composer(){
  const sendMessage = useStore(s => s.sendMessage)
  const isLoading = useStore(s => s.isLoading)
  const [text, setText] = useState('')
  const [emoji, setEmoji] = useState('')
  const [gifInput, setGifInput] = useState('')

  function send(){
    if (!text && !emoji && !gifInput) return
    const message = text + (emoji ? ' ' + emoji : '') + (gifInput ? ' ' + gifInput : '')
    sendMessage(message)
    setText(''); setEmoji(''); setGifInput('')
  }

  return (
    <div className="mt-3 border-t dark:border-zinc-700 pt-3">
      <div className="flex gap-2 items-stretch flex-col sm:flex-row">
        <label className="sr-only" htmlFor="chat-input">Message</label>
        <input id="chat-input" className="flex-1 rounded-xl px-3 py-2 bg-white dark:bg-zinc-800 outline-none focus:ring-2 ring-brand-400 w-full" placeholder="Type a message…" value={text} onChange={e=>setText(e.target.value)} onKeyDown={e=>{ if(e.key==='Enter' && !e.shiftKey){ e.preventDefault(); send(); }}} />
        <button 
          aria-label="Send" 
          onClick={send} 
          disabled={isLoading}
          className="rounded-xl px-4 py-2 bg-brand-500 text-white hover:bg-brand-600 disabled:opacity-50 disabled:cursor-not-allowed w-full sm:w-auto"
        >
          {isLoading ? 'Sending...' : 'Send'}
        </button>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-2">
        <div className="flex items-center gap-1" role="group" aria-label="Quick emojis">
          {sampleEmojis.map(em => (
            <button key={em} className="px-2 py-1 rounded-lg bg-white dark:bg-zinc-800 hover:ring-2 ring-brand-300" onClick={()=>setEmoji(em)} aria-label={"Choose emoji " + em}>
              <span className="text-xl">{em}</span>
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <input className="rounded-lg px-3 py-1 bg-white dark:bg-zinc-800 w-full sm:w-56" placeholder="Paste GIF URL" value={gifInput} onChange={e=>setGifInput(e.target.value)} aria-label="GIF URL" />
          <div className="flex gap-1">
            {gifSuggestions.map((u,i)=>(
              <button key={i} className="text-xs underline" onClick={()=>setGifInput(u)}>suggestion {i+1}</button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
