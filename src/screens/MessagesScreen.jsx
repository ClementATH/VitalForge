import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Sparkles, Send, ChevronLeft } from 'lucide-react'
import { useStore } from '../hooks/useStore'
import { staggerContainer, staggerItem } from '../lib/animations'
import { timeAgo } from '../lib/utils'

export default function MessagesScreen() {
  const { messages, chatMessages, sendAIMessage, sendMessage } = useStore()
  const [activeChat, setActiveChat] = useState(null)
  const [chatInput, setChatInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const chatEndRef = useRef(null)

  useEffect(() => {
    if (activeChat) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [chatMessages, activeChat, isTyping])

  const handleSend = () => {
    if (!chatInput.trim()) return
    const text = chatInput.trim()
    setChatInput('')

    if (activeChat?.isAI) {
      setIsTyping(true)
      sendAIMessage(text)
      setTimeout(() => setIsTyping(false), 1500)
    } else {
      sendMessage(activeChat.id, text)
    }
  }

  if (activeChat) {
    return (
      <motion.div className="flex flex-col h-[calc(100vh-140px)]" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        {/* Chat Header */}
        <div className="flex items-center gap-3 pb-3 border-b border-white/[0.04]">
          <button onClick={() => setActiveChat(null)} className="w-8 h-8 rounded-full bg-vf-surface1 flex items-center justify-center text-vf-text">
            <ChevronLeft size={18} />
          </button>
          <div className="flex items-center gap-2">
            {activeChat.isAI ? (
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-vf-social to-vf-accent flex items-center justify-center">
                <Sparkles size={14} className="text-white" />
              </div>
            ) : (
              <div className="w-8 h-8 rounded-full bg-vf-surface3 flex items-center justify-center font-bold text-xs text-vf-text">
                {activeChat.avatar}
              </div>
            )}
            <h2 className="text-sm font-bold text-vf-text">{activeChat.name}</h2>
          </div>
        </div>

        {/* Chat Messages */}
        <div className="flex-1 overflow-y-auto py-4 space-y-3">
          {activeChat.isAI ? (
            chatMessages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-vf-accent text-vf-bg rounded-br-sm font-medium'
                    : 'crystal-card rounded-bl-sm text-vf-secondary'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))
          ) : (
            <div className="text-center text-xs text-vf-dim py-8">Say hi to {activeChat.name}!</div>
          )}

          {isTyping && (
            <div className="flex justify-start">
              <div className="crystal-card rounded-2xl rounded-bl-sm px-4 py-3">
                <div className="flex gap-1.5">
                  {[0, 1, 2].map(i => (
                    <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-vf-dim" animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.2, repeat: Infinity, delay: i * 0.2 }} />
                  ))}
                </div>
              </div>
            </div>
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Chat Input */}
        <div className="pt-2">
          <div className="relative">
            <input
              type="text"
              value={chatInput}
              onChange={e => setChatInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="w-full bg-vf-surface1 border border-white/[0.06] rounded-2xl pl-4 pr-12 py-3.5 text-sm text-vf-text placeholder-vf-muted focus:outline-none focus:border-vf-accent/30"
            />
            <button
              onClick={handleSend}
              className={`absolute right-2 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                chatInput.trim() ? 'bg-vf-accent text-vf-bg' : 'bg-vf-surface3 text-vf-dim'
              }`}
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div className="space-y-4 pb-24" variants={staggerContainer} initial="hidden" animate="show">

      <motion.div variants={staggerItem}>
        <h1 className="text-2xl font-display font-black text-vf-text">Messages</h1>
      </motion.div>

      {/* Search */}
      <motion.div variants={staggerItem} className="crystal-card p-2">
        <div className="flex items-center gap-2 px-2">
          <Search size={16} className="text-vf-dim" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="flex-1 bg-transparent py-2 text-sm text-vf-text outline-none placeholder:text-vf-muted"
          />
        </div>
      </motion.div>

      <div className="space-y-2">
        {messages.map(conv => (
          <motion.div key={conv.id} variants={staggerItem}>
            <button
              onClick={() => setActiveChat(conv)}
              className="w-full text-left crystal-card p-4 flex items-center gap-3 active:bg-vf-surface2 transition-colors"
            >
              <div className="relative">
                {conv.isAI ? (
                  <div className="w-11 h-11 rounded-full p-[2px] bg-gradient-to-tr from-vf-social to-vf-accent">
                    <div className="w-full h-full rounded-full bg-vf-surface2 flex items-center justify-center border-2 border-vf-bg">
                      <Sparkles size={14} className="text-vf-accent" />
                    </div>
                  </div>
                ) : (
                  <div className="w-11 h-11 rounded-full bg-vf-surface2 flex items-center justify-center border border-white/[0.06]">
                    <span className="text-xs font-bold text-vf-text">{conv.avatar}</span>
                  </div>
                )}
                {conv.unread > 0 && (
                  <div className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 bg-vf-accent border-2 border-vf-bg rounded-full flex items-center justify-center">
                    <span className="text-[8px] font-bold text-vf-bg">{conv.unread}</span>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex justify-between items-baseline mb-0.5">
                  <h3 className={`text-sm font-bold truncate ${conv.unread > 0 ? 'text-vf-text' : 'text-vf-secondary'}`}>{conv.name}</h3>
                  <span className="text-[10px] text-vf-muted shrink-0 ml-2">{timeAgo(conv.updatedAt)}</span>
                </div>
                <p className={`text-xs truncate ${conv.unread > 0 ? 'text-vf-text font-medium' : 'text-vf-dim'}`}>{conv.lastMessage}</p>
              </div>
            </button>
          </motion.div>
        ))}
      </div>
    </motion.div>
  )
}
