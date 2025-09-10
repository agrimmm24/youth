import { create } from 'zustand'

const todayKey = () => new Date().toISOString().slice(0,10)
const API_BASE_URL = 'http://127.0.0.1:5000'

// API functions
const api = {
  async chat(userId, message) {
    const response = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, message })
    })
    if (!response.ok) {
      const text = await response.text().catch(() => '')
      throw new Error(`HTTP ${response.status} ${text}`)
    }
    return response.json()
  },
  
  async logMood(userId, mood, note) {
    const response = await fetch(`${API_BASE_URL}/mood`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ user_id: userId, mood, note })
    })
    return response.json()
  },
  
  async getHistory(userId) {
    const response = await fetch(`${API_BASE_URL}/history/${userId}`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response.json()
  },
  
  async getResources() {
    const response = await fetch(`${API_BASE_URL}/resources`)
    if (!response.ok) throw new Error(`HTTP ${response.status}`)
    return response.json()
  }
}

export const useStore = create((set, get) => ({
  theme: 'bubble', // 'bubble' | 'dark' | 'light'
  user: { name: 'You', avatar: 'smile', id: 'user_' + Date.now() },
  bot: { name: 'Navi', avatar: 'spark' },
  messages: [
    { id: 1, from: 'bot', type: 'text', text: 'Hey! I\'m Navi. Want to journal, do a quick quiz, or a 1‑min breathing break? 🌟'}
  ],
  points: 0,
  streak: 0,
  lastActiveDay: null,
  isLoading: false,

  setTheme: (t) => set({ theme: t }),
  setUserAvatar: (a) => set(state => ({ user: { ...state.user, avatar: a }})),
  addMessage: (msg) => set(state => ({ messages: [...state.messages, { id: Date.now(), ...msg }] })),
  awardPoints: (n) => set(state => ({ points: state.points + n })),
  setLoading: (loading) => set({ isLoading: loading }),
  
  completeDaily: () => {
    const curr = todayKey()
    const last = get().lastActiveDay
    let streak = get().streak
    if (last && (new Date(curr) - new Date(last) === 86400000)) {
      streak += 1
    } else if (last !== curr) {
      streak = 1
    }
    set({ lastActiveDay: curr, streak, points: get().points + 10 })
  },
  
  // API methods
  sendMessage: async (message) => {
    const { user, addMessage, setLoading, awardPoints, completeDaily } = get()
    setLoading(true)
    
    // Add user message immediately
    addMessage({ from: 'user', type: 'text', text: message })
    
    try {
      const response = await api.chat(user.id, message)
      addMessage({ from: 'bot', type: 'text', text: response.response })
      awardPoints(2)
      completeDaily()
    } catch (error) {
      console.error('Chat error:', error)
      addMessage({ from: 'bot', type: 'text', text: 'Sorry, I encountered an error. Please try again.' })
    } finally {
      setLoading(false)
    }
  },
  
  logMood: async (mood, note = '') => {
    const { user, logMood } = get()
    try {
      await api.logMood(user.id, mood, note)
      console.log('Mood logged successfully')
    } catch (error) {
      console.error('Mood logging error:', error)
    }
  },
  
  loadHistory: async () => {
    const { user, set } = get()
    try {
      const history = await api.getHistory(user.id)
      const messages = history.map((conv, index) => [
        { id: `user_${index}`, from: 'user', type: 'text', text: conv.message },
        { id: `bot_${index}`, from: 'bot', type: 'text', text: conv.bot_response }
      ]).flat()
      set({ messages: [...get().messages, ...messages] })
    } catch (error) {
      console.error('History loading error:', error)
    }
  }
}))
