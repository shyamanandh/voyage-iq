import { useState, useRef, useEffect } from 'react'
import { Send } from 'lucide-react'

export default function ChatInput({ onSend, disabled }) {
    const [message, setMessage] = useState('')
    const textareaRef = useRef(null)

    // Auto-resize textarea
    useEffect(() => {
        if (textareaRef.current) {
            textareaRef.current.style.height = 'auto'
            textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px'
        }
    }, [message])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (message.trim() && !disabled) {
            onSend(message.trim())
            setMessage('')
        }
    }

    const handleKeyDown = (e) => {
        // Enter sends message, Shift+Enter for new line
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault()
            handleSubmit(e)
        }
    }

    return (
        <form onSubmit={handleSubmit} className="border-t border-white/10 bg-white/[0.03] backdrop-blur-md p-4">
            <div className="max-w-4xl mx-auto flex gap-3 items-end">
                <textarea
                    ref={textareaRef}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about travel plans, weather, hotels, or anything travel-related..."
                    disabled={disabled}
                    rows={1}
                    className="flex-1 bg-white/[0.06] border border-white/10 rounded-2xl px-4 py-3 text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-violet-500 resize-none max-h-32 disabled:opacity-50 disabled:cursor-not-allowed"
                />
                <button
                    type="submit"
                    disabled={!message.trim() || disabled}
                    className="flex-shrink-0 bg-gradient-to-br from-violet-500 to-violet-600 hover:from-violet-400 hover:to-violet-500 disabled:bg-zinc-700 disabled:cursor-not-allowed rounded-full p-3 transition-colors shadow-lg shadow-violet-900/50"
                >
                    <Send size={20} className="text-white" />
                </button>
            </div>
            <p className="text-xs text-zinc-500 text-center mt-2">
                Press Enter to send • Shift + Enter for new line
            </p>
        </form>
    )
}
