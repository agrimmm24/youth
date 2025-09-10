import React, { useEffect } from 'react'
import { useStore } from './store'
import { cn } from './utils'
import ChatWindow from './components/ChatWindow.jsx'
import Composer from './components/Composer.jsx'
import ThemeSwitcher from './components/ThemeSwitcher.jsx'
import GamificationHUD from './components/GamificationHUD.jsx'
import QuizWidget from './components/QuizWidget.jsx'
import BreathWidget from './components/BreathWidget.jsx'
import JournalWidget from './components/JournalWidget.jsx'
import SettingsPanel from './components/SettingsPanel.jsx'

export default function App() {
  const theme = useStore(s => s.theme)

  useEffect(() => {
    const root = document.documentElement
    if (theme === 'dark') root.classList.add('dark')
    else root.classList.remove('dark')
  }, [theme])

  return (
    <div className={cn('min-h-screen transition-colors', theme === 'dark' ? 'bg-zinc-900 text-zinc-100' : theme === 'light' ? 'bg-zinc-50 text-zinc-900' : 'bg-gradient-to-br from-brand-50 via-white to-brand-100')}>
      <div className="max-w-5xl mx-auto p-4 sm:p-6">
        <header className="flex items-center justify-between gap-3 mb-4">
          <h1 className="text-2xl font-bold">Navi • Youth Chatbot</h1>
          <div className="flex items-center gap-2">
            <ThemeSwitcher/>
            <SettingsPanel/>
          </div>
        </header>

        <GamificationHUD/>

        <main className="grid lg:grid-cols-3 gap-4 items-start">
          <section className="lg:col-span-2 glass rounded-xl shadow-soft p-3 sm:p-4">
            <ChatWindow/>
            <Composer/>
          </section>

          <aside className="space-y-4">
            <QuizWidget/>
            <BreathWidget/>
            <JournalWidget/>
          </aside>
        </main>

        <footer className="text-xs opacity-70 mt-6">Built with React + Tailwind • Accessible, responsive, youth‑friendly.</footer>
      </div>
    </div>
  )
}
