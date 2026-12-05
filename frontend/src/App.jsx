import { useState, useRef, useEffect } from 'react'
import ChatMessage from './components/ChatMessage'
import ChatInput from './components/ChatInput'
import ThinkingSteps from './components/ThinkingSteps'
import Hero from './components/Hero'
import { Plane, Plus, Home } from 'lucide-react'

// API URL configuration - use environment variable or fallback to proxy
const API_URL = import.meta.env.VITE_API_URL || ''

// WHY: Each browser tab gets its own conversation thread. A fixed ID would make
// every visitor of the deployed site share (and see context from) one conversation.
const newSessionId = () =>
    (typeof crypto !== 'undefined' && crypto.randomUUID)
        ? crypto.randomUUID()
        : `${Date.now()}-${Math.random().toString(36).slice(2)}`

function App() {
    const [sessionId, setSessionId] = useState(newSessionId)
    const [messages, setMessages] = useState([])
    const [view, setView] = useState('home') // 'home' | 'chat'
    const [isLoading, setIsLoading] = useState(false)
    const [thinkingSteps, setThinkingSteps] = useState([])
    const messagesEndRef = useRef(null)

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }

    useEffect(() => {
        scrollToBottom()
    }, [messages, isLoading, thinkingSteps])

    const handleSendMessage = async (userMessage) => {
        setView('chat')
        setMessages(prev => [...prev, { role: 'user', content: userMessage }])
        setIsLoading(true)
        setThinkingSteps([])

        try {
            const response = await fetch(`${API_URL}/api/chat/stream`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    message: userMessage,
                    session_id: sessionId
                }),
            })

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`)
            }

            const reader = response.body.getReader()
            const decoder = new TextDecoder()
            let buffer = ''

            while (true) {
                const { done, value } = await reader.read()
                if (done) break

                buffer += decoder.decode(value, { stream: true })
                const lines = buffer.split('\n')
                buffer = lines.pop() || ''

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        const data = JSON.parse(line.slice(6))

                        if (data.type === 'thinking') {
                            setThinkingSteps(prev => [...prev, { type: 'thinking', message: data.message }])
                        } else if (data.type === 'tool_start') {
                            setThinkingSteps(prev => [...prev, { type: 'tool_start', message: data.message }])
                        } else if (data.type === 'tool_end') {
                            setThinkingSteps(prev => [...prev, { type: 'tool_end', message: data.message }])
                        } else if (data.type === 'complete') {
                            setMessages(prev => [...prev, { role: 'assistant', content: data.response }])
                            setThinkingSteps([])
                        } else if (data.type === 'error') {
                            throw new Error(data.message)
                        }
                    }
                }
            }
        } catch (err) {
            console.error('[ERROR]:', err)
            setMessages(prev => [...prev, {
                role: 'assistant',
                content: `❌ **Error**: ${err.message || 'Failed to connect'}. Please check backend.`
            }])
            setThinkingSteps([])
        } finally {
            setIsLoading(false)
        }
    }

    // Home keeps the current conversation so the user can come back to it
    const goHome = () => setView('home')

    const startNewChat = () => {
        if (isLoading) return
        setMessages([])
        setThinkingSteps([])
        setSessionId(newSessionId())
        setView('home')
    }

    if (view === 'home' || messages.length === 0) {
        return (
            <Hero
                onSend={handleSendMessage}
                disabled={isLoading}
                hasChat={messages.length > 0}
                onResumeChat={() => setView('chat')}
                onNewChat={startNewChat}
            />
        )
    }

    return (
        <div className="h-screen flex flex-col bg-[#0b0a1f] bg-[radial-gradient(ellipse_at_top_right,rgba(124,58,237,0.18),transparent_55%)]">
            <header className="border-b border-white/10 bg-white/[0.03] backdrop-blur-md px-6 py-4 flex-shrink-0">
                <div className="max-w-4xl mx-auto flex items-center justify-between gap-3">
                    <button onClick={goHome} className="flex items-center gap-3 text-left" title="Go to home page">
                        <div className="bg-violet-600 p-2 rounded-xl shadow-lg shadow-violet-900/50">
                            <Plane size={22} className="text-white" />
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-white leading-tight">VoyageIQ</h1>
                            <p className="text-xs text-zinc-400">Your AI travel companion</p>
                        </div>
                    </button>
                    <div className="flex items-center gap-2">
                    <button
                        onClick={goHome}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] hover:bg-white/[0.1] hover:border-violet-400/40 px-4 py-2 text-sm text-white transition"
                        title="Go to home page (your chat is kept)"
                    >
                        <Home size={16} /> Home
                    </button>
                    <button
                        onClick={startNewChat}
                        disabled={isLoading}
                        className="flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] hover:bg-white/[0.1] hover:border-violet-400/40 px-4 py-2 text-sm text-white transition disabled:opacity-50"
                    >
                        <Plus size={16} /> New chat
                    </button>
                    </div>
                </div>
            </header>

            <div className="flex-1 overflow-y-auto px-6 py-6">
                <div className="max-w-4xl mx-auto">
                    {messages.map((message, index) => (
                        <ChatMessage key={index} role={message.role} content={message.content} />
                    ))}

                    {isLoading && thinkingSteps.length > 0 && (
                        <ThinkingSteps steps={thinkingSteps} />
                    )}

                    <div ref={messagesEndRef} />
                </div>
            </div>

            <ChatInput onSend={handleSendMessage} disabled={isLoading} />
        </div>
    )
}

export default App
