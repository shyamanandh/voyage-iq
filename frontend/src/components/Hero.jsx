import { useState, useRef } from 'react'
import { Sparkles, ArrowRight, Plane, BedDouble, MapPin, CloudSun, MessageSquare, Plus } from 'lucide-react'
import HeroScene from './HeroScene'

const GREETING_NAME = import.meta.env.VITE_GREETING_NAME || 'Traveler'

const quickActions = [
    // Cards only pre-fill a starter phrase; the user types the place and sends it.
    { icon: Plane, title: 'Plan a Trip', subtitle: 'Get a full itinerary', starter: 'Plan a trip to ', hint: 'Type a destination, e.g. Plan a 3-day trip to Manali' },
    { icon: BedDouble, title: 'Find Hotels', subtitle: 'Best stays for you', starter: 'Find hotels in ', hint: 'Type a city, e.g. Find hotels in Goa' },
    { icon: MapPin, title: 'Discover Places', subtitle: 'Explore top spots', starter: 'Top places to visit in ', hint: 'Type a city, e.g. Top places to visit in Jaipur' },
    { icon: CloudSun, title: 'Check Weather', subtitle: 'Plan with confidence', starter: 'What is the weather in ', hint: 'Type a city, e.g. What is the weather in Ooty' },
]

export default function Hero({ onSend, disabled, hasChat, onResumeChat, onNewChat }) {
    const [message, setMessage] = useState('')
    const [starter, setStarter] = useState(null)
    const inputRef = useRef(null)

    // Block sending a bare starter like "Find hotels in" with no place typed
    const canSend = message.trim().length > 0 &&
        (!starter || message.trim().length > starter.starter.trim().length)

    const pickAction = (action) => {
        setStarter(action)
        setMessage(action.starter)
        requestAnimationFrame(() => {
            const el = inputRef.current
            if (el) {
                el.focus()
                el.setSelectionRange(action.starter.length, action.starter.length)
            }
        })
    }

    const submit = (e) => {
        e.preventDefault()
        if (canSend && !disabled) {
            onSend(message.trim())
            setMessage('')
            setStarter(null)
        }
    }

    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[#0b0a1f]">
            <HeroScene />

            {/* top bar */}
            <header className="relative z-10 flex items-center justify-between px-6 md:px-12 py-6">
                <div className="flex items-center gap-2.5">
                    <div className="bg-violet-600/90 p-2 rounded-xl shadow-lg shadow-violet-900/50">
                        <Plane size={20} className="text-white" />
                    </div>
                    <span className="text-white font-semibold text-lg tracking-tight">VoyageIQ</span>
                </div>
                {hasChat && (
                    <div className="flex items-center gap-2">
                        <button
                            onClick={onNewChat}
                            disabled={disabled}
                            className="hidden sm:flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.06] hover:bg-white/[0.12] backdrop-blur-md px-4 py-2 text-sm text-white transition disabled:opacity-50"
                        >
                            <Plus size={16} /> New chat
                        </button>
                        <button
                            onClick={onResumeChat}
                            className="flex items-center gap-2 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 hover:from-violet-400 hover:to-indigo-500 px-4 py-2 text-sm font-medium text-white shadow-lg shadow-violet-900/50 transition"
                        >
                            <MessageSquare size={16} /> Back to chat
                        </button>
                    </div>
                )}
            </header>

            <div className="relative z-10 px-6 md:px-12 pt-6 md:pt-14 pb-16 max-w-3xl">
                {/* flight path */}
                <div className="hidden md:block absolute left-[430px] top-0 w-[300px] h-[130px]">
                    <svg viewBox="0 0 300 130" className="w-full h-full overflow-visible">
                        <path d="M 0 125 C 90 110 160 40 255 18" fill="none" stroke="#a78bfa" strokeWidth="2" strokeDasharray="6 7" opacity="0.8" />
                    </svg>
                    <Plane size={34} className="absolute -right-3 -top-2 text-violet-300 rotate-[-8deg] drop-shadow-[0_0_12px_rgba(167,139,250,0.7)]" />
                </div>

                <p className="text-xl md:text-2xl font-semibold text-zinc-300 mb-3">
                    Hello {GREETING_NAME}! <span className="inline-block animate-[wave_2s_ease-in-out_infinite] origin-[70%_70%]">👋</span>
                </p>
                <h1 className="text-5xl md:text-7xl font-bold leading-[1.05] tracking-tight text-white">
                    Where shall we
                    <br />
                    <span className="bg-gradient-to-r from-violet-400 to-purple-300 bg-clip-text text-transparent">travel</span> today?
                </h1>
                <p className="mt-5 text-lg md:text-xl text-zinc-300">
                    Your AI travel companion, ready to plan unforgettable journeys.
                </p>

                <form onSubmit={submit} className="mt-10 max-w-2xl">
                    <div className="flex items-center gap-3 rounded-full bg-white/[0.06] border border-white/10 backdrop-blur-md pl-6 pr-2 py-2 shadow-2xl shadow-black/40 focus-within:border-violet-400/60 focus-within:ring-2 focus-within:ring-violet-500/30 transition">
                        <Sparkles size={24} className="text-violet-400 flex-shrink-0" />
                        <input
                            ref={inputRef}
                            value={message}
                            onChange={(e) => {
                                setMessage(e.target.value)
                                if (!e.target.value) setStarter(null)
                            }}
                            placeholder="Plan a 5-day trip to Japan..."
                            disabled={disabled}
                            className="flex-1 bg-transparent py-3 text-base md:text-lg text-white placeholder-zinc-400 focus:outline-none disabled:opacity-50"
                        />
                        <button
                            type="submit"
                            disabled={!canSend || disabled}
                            aria-label="Send"
                            className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-full bg-gradient-to-br from-violet-500 to-indigo-600 hover:from-violet-400 hover:to-indigo-500 disabled:opacity-60 flex items-center justify-center shadow-lg shadow-violet-900/60 transition"
                        >
                            <ArrowRight size={24} className="text-white" />
                        </button>
                    </div>
                    {starter && (
                        <p className="mt-3 ml-6 text-sm text-violet-300/90">{starter.hint}</p>
                    )}
                </form>

                <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 lg:w-[960px] max-w-[calc(100vw-3rem)]">
                    {quickActions.map((action) => {
                        const { icon: Icon, title, subtitle } = action
                        const active = starter?.title === title
                        return (
                        <button
                            key={title}
                            type="button"
                            onClick={() => pickAction(action)}
                            disabled={disabled}
                            className={`group flex items-center gap-4 rounded-2xl bg-white/[0.05] hover:bg-white/[0.09] border ${active ? 'border-violet-400/70 bg-violet-500/10' : 'border-white/10'} hover:border-violet-400/40 backdrop-blur-md px-5 py-4 text-left transition`}
                        >
                            <Icon size={30} className="text-violet-400 group-hover:scale-110 transition-transform flex-shrink-0" />
                            <span>
                                <span className="block text-white font-semibold">{title}</span>
                                <span className="block text-sm text-zinc-400">{subtitle}</span>
                            </span>
                        </button>
                        )
                    })}
                </div>
            </div>
        </section>
    )
}
