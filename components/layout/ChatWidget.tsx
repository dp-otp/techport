'use client'

import { useState, useRef, useEffect } from 'react'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ArrowUp } from 'lucide-react'

interface Message {
  id: string
  role: 'user' | 'ai'
  content: string
}

const INITIAL_MESSAGES: Message[] = [
  {
    id: '1',
    role: 'ai',
    content: "Hi — I'm Techbot. Ask me anything about CDS declarations, CPC codes, EORI validation, or HMRC procedures.",
  },
]

export function ChatWidget() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES)
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const [showInvite, setShowInvite] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (pathname === '/assistant') return
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, pathname])

  useEffect(() => {
    if (pathname === '/assistant') return
    if (typeof sessionStorage === 'undefined') return
    if (sessionStorage.getItem('tp-invite-shown')) return
    const show = setTimeout(() => setShowInvite(true), 4000)
    const hide = setTimeout(() => {
      setShowInvite(false)
      sessionStorage.setItem('tp-invite-shown', '1')
    }, 10000)
    return () => { clearTimeout(show); clearTimeout(hide) }
  }, [pathname])

  if (pathname === '/assistant') return null

  const handleOpen = () => {
    setOpen(true)
    setShowInvite(false)
    sessionStorage.setItem('tp-invite-shown', '1')
  }

  const handleSend = () => {
    if (!input.trim()) return
    const userMsg: Message = { id: Date.now().toString(), role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setTyping(true)

    setTimeout(() => {
      setTyping(false)
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'ai',
        content: 'Thank you for your question. For detailed customs guidance, visit our full AI Assistant at /assistant for a richer experience.',
      }
      setMessages(prev => [...prev, aiMsg])
    }, 1800)
  }

  return (
    <div
      style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9997 }}
      role="complementary"
      aria-label="Techbot chat"
    >
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.div
            key="collapsed"
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: '12px' }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 300, damping: 24 }}
          >
            {/* Speech bubble invitation */}
            <AnimatePresence>
              {showInvite && (
                <motion.div
                  style={{
                    padding: '10px 16px', borderRadius: '14px',
                    background: 'rgba(200,210,220,0.55)',
                    backdropFilter: 'blur(28px) saturate(180%)',
                    WebkitBackdropFilter: 'blur(28px) saturate(180%)',
                    border: '1px solid rgba(255,255,255,0.50)',
                    boxShadow: '0 8px 32px rgba(112,150,182,0.18), 0 1px 0 rgba(255,255,255,0.70) inset',
                    pointerEvents: 'none', position: 'relative',
                  }}
                  initial={{ opacity: 0, y: 8, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 380, damping: 26 }}
                >
                  <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '12px', color: '#3D5470', margin: 0, whiteSpace: 'nowrap' }}>
                    Ask Techbot about UK customs →
                  </p>
                  <div aria-hidden="true" style={{
                    position: 'absolute', bottom: '-5px', right: '20px', width: '10px', height: '10px',
                    transform: 'rotate(45deg)',
                    background: 'rgba(200,210,220,0.55)',
                    borderRight: '1px solid rgba(255,255,255,0.50)',
                    borderBottom: '1px solid rgba(255,255,255,0.50)',
                  }} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Floating button — silver-petrol glass */}
            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.08, boxShadow: '0 8px 32px rgba(112,150,182,0.25), 0 0 0 1px rgba(255,255,255,0.40), 0 1px 0 rgba(255,255,255,0.80) inset' }}
              whileTap={{ scale: 0.95 }}
              style={{
                width: '52px', height: '52px', borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                background: 'linear-gradient(145deg, rgba(200,210,220,0.60) 0%, rgba(185,200,215,0.45) 100%)',
                backdropFilter: 'blur(24px) saturate(170%)',
                WebkitBackdropFilter: 'blur(24px) saturate(170%)',
                border: '1px solid rgba(255,255,255,0.50)',
                boxShadow: '4px 4px 16px rgba(112,150,182,0.18), -2px -2px 10px rgba(255,255,255,0.65), 0 1px 0 rgba(255,255,255,0.80) inset',
                color: '#3D5470',
                cursor: 'pointer',
              }}
              aria-label="Open Techbot"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
              </svg>
            </motion.button>
          </motion.div>
        ) : (
          /* Expanded — silver-petrol glassmorphism panel */
          <motion.div
            key="expanded"
            style={{
              width: 380, height: 520,
              borderRadius: '24px',
              overflow: 'hidden',
              display: 'flex', flexDirection: 'column',
              background: 'linear-gradient(160deg, rgba(195,208,222,0.55) 0%, rgba(185,200,218,0.45) 30%, rgba(175,195,212,0.40) 60%, rgba(180,200,215,0.48) 100%)',
              backdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
              WebkitBackdropFilter: 'blur(40px) saturate(200%) brightness(1.05)',
              border: '1px solid rgba(255,255,255,0.50)',
              boxShadow:
                '0 24px 80px rgba(112,150,182,0.25), ' +
                '-8px -8px 32px rgba(255,255,255,0.50), ' +
                '0 1.5px 0 rgba(255,255,255,0.85) inset, ' +
                '0 -1px 4px rgba(140,165,185,0.12) inset',
            }}
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.85, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 28 }}
            role="dialog"
            aria-label="Techbot chat"
          >
            {/* Header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '16px 20px',
              borderBottom: '1px solid rgba(255,255,255,0.30)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#1E7A8F', boxShadow: '0 0 8px rgba(30,122,143,0.45)' }} />
                <span style={{ fontFamily: 'var(--font-display), sans-serif', fontSize: '15px', fontWeight: 700, color: '#0F1E2E', letterSpacing: '-0.02em' }}>Techbot</span>
                <span style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', fontWeight: 500, color: 'rgba(30,122,143,0.60)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>online</span>
              </div>
              <button
                onClick={() => setOpen(false)}
                style={{
                  width: '28px', height: '28px', borderRadius: '8px',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  background: 'rgba(255,255,255,0.30)',
                  border: '1px solid rgba(255,255,255,0.40)',
                  color: '#3D5470', cursor: 'pointer',
                  transition: 'background 0.15s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.50)'}
                onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.30)'}
                aria-label="Close Techbot"
              >
                <X size={14} />
              </button>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px', display: 'flex', flexDirection: 'column', gap: '12px' }} aria-live="polite">
              {messages.map(msg => (
                <div key={msg.id} style={{ maxWidth: '85%', alignSelf: msg.role === 'user' ? 'flex-end' : 'flex-start' }}>
                  <div style={{
                    padding: '10px 14px',
                    borderRadius: msg.role === 'user' ? '14px 14px 4px 14px' : '14px 14px 14px 4px',
                    fontFamily: 'var(--font-rounded), sans-serif', fontSize: '13px', lineHeight: 1.55,
                    ...(msg.role === 'user' ? {
                      background: 'rgba(30,122,143,0.15)',
                      border: '1px solid rgba(30,122,143,0.20)',
                      color: '#0F1E2E',
                    } : {
                      background: 'rgba(255,255,255,0.35)',
                      border: '1px solid rgba(255,255,255,0.45)',
                      boxShadow: '0 2px 8px rgba(112,150,182,0.08), 0 0.5px 0 rgba(255,255,255,0.70) inset',
                      color: '#3D5470',
                    }),
                  }}>
                    {msg.content}
                  </div>
                </div>
              ))}

              {typing && (
                <div style={{ alignSelf: 'flex-start' }}>
                  <div style={{
                    padding: '12px 16px', borderRadius: '14px 14px 14px 4px',
                    background: 'rgba(255,255,255,0.35)',
                    border: '1px solid rgba(255,255,255,0.45)',
                    display: 'flex', gap: '5px',
                  }}>
                    {[0, 1, 2].map(i => (
                      <span key={i} style={{
                        width: '6px', height: '6px', borderRadius: '50%',
                        background: '#1E7A8F', opacity: 0.5,
                        animation: `_techbot_dot 1.2s ease-in-out ${i * 0.15}s infinite`,
                      }} />
                    ))}
                  </div>
                  <style>{`
                    @keyframes _techbot_dot {
                      0%, 100% { opacity: 0.3; transform: translateY(0); }
                      50% { opacity: 1; transform: translateY(-3px); }
                    }
                  `}</style>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div style={{ padding: '12px 16px 16px', borderTop: '1px solid rgba(255,255,255,0.25)' }}>
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                padding: '8px 12px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.35)',
                border: '1px solid rgba(255,255,255,0.45)',
                boxShadow: '0 1px 0 rgba(255,255,255,0.60) inset',
              }}>
                <input
                  type="text"
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); handleSend() } }}
                  placeholder="Ask about customs..."
                  style={{
                    flex: 1, background: 'transparent', border: 'none', outline: 'none',
                    fontFamily: 'var(--font-rounded), sans-serif', fontSize: '13px',
                    color: '#0F1E2E', minWidth: 0,
                  }}
                  aria-label="Type a message"
                />
                <button
                  onClick={handleSend}
                  disabled={!input.trim()}
                  style={{
                    width: '30px', height: '30px', borderRadius: '50%',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    background: input.trim() ? '#1E7A8F' : 'rgba(15,30,46,0.08)',
                    border: 'none',
                    color: input.trim() ? '#fff' : 'rgba(15,30,46,0.20)',
                    cursor: input.trim() ? 'pointer' : 'not-allowed',
                    transition: 'background 0.15s ease',
                    flexShrink: 0,
                  }}
                  aria-label="Send message"
                >
                  <ArrowUp size={14} />
                </button>
              </div>
              <p style={{ fontFamily: 'var(--font-rounded), sans-serif', fontSize: '10px', color: 'rgba(15,30,46,0.25)', textAlign: 'center', marginTop: '8px' }}>
                Powered by Techbot AI
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
