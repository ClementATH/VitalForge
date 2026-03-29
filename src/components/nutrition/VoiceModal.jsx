import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Mic, X, Brain, Check, Plus, Volume2, Sparkles } from 'lucide-react'
import ModalOverlay from './ModalOverlay'

// ── Voice Demo Data ──
const voiceTranscript = 'I had a grilled chicken sandwich with a side salad and a glass of orange juice'
const voiceParsedItems = [
  { name: 'Grilled Chicken Sandwich', cal: 420, protein: 38, carbs: 34, fat: 14 },
  { name: 'Side Salad w/ Dressing', cal: 145, protein: 4, carbs: 12, fat: 9 },
  { name: 'Orange Juice (12oz)', cal: 168, protein: 2, carbs: 39, fat: 0.5 },
]

export default function VoiceModal({ isOpen, onClose, addMealItem, addToast }) {
  const [phase, setPhase] = useState('idle') // idle | recording | processing | results
  const [addedItems, setAddedItems] = useState({})

  useEffect(() => {
    if (isOpen) {
      setPhase('idle')
      setAddedItems({})
    }
  }, [isOpen])

  const startRecording = () => {
    setPhase('recording')
    setTimeout(() => setPhase('processing'), 2500)
    setTimeout(() => setPhase('results'), 4000)
  }

  const handleAddItem = (item, index) => {
    addMealItem(4, { name: item.name, cal: item.cal, protein: item.protein, carbs: item.carbs, fat: item.fat })
    addToast(`Added ${item.name}`, 'success')
    setAddedItems(prev => ({ ...prev, [index]: true }))
  }

  const handleAddAll = () => {
    voiceParsedItems.forEach((item, i) => {
      if (!addedItems[i]) {
        addMealItem(4, { name: item.name, cal: item.cal, protein: item.protein, carbs: item.carbs, fat: item.fat })
        setAddedItems(prev => ({ ...prev, [i]: true }))
      }
    })
    addToast('All items added to Dinner', 'success')
  }

  const totalCal = voiceParsedItems.reduce((sum, item) => sum + item.cal, 0)

  return (
    <ModalOverlay isOpen={isOpen} onClose={onClose}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Mic size={18} className="text-vf-habits" />
          <span className="text-sm font-display font-bold text-vf-text">Voice Log</span>
        </div>
        <button onClick={onClose} className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
          <X size={16} className="text-vf-dim" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Idle / Recording / Processing */}
        {(phase === 'idle' || phase === 'recording' || phase === 'processing') && (
          <div className="flex flex-col items-center py-8 gap-6">
            {/* Mic visualization */}
            <div className="relative">
              {/* Pulse rings when recording */}
              {phase === 'recording' && (
                <>
                  {[0, 1, 2].map(i => (
                    <motion.div
                      key={i}
                      className="absolute inset-0 rounded-full border-2 border-vf-habits/30"
                      initial={{ scale: 1, opacity: 0.6 }}
                      animate={{ scale: [1, 2.2 + i * 0.3], opacity: [0.6, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.4 }}
                      style={{ margin: -(i * 4) }}
                    />
                  ))}
                </>
              )}
              <motion.button
                className={`relative z-10 w-20 h-20 rounded-full flex items-center justify-center transition-colors ${
                  phase === 'recording'
                    ? 'bg-vf-habits text-vf-bg'
                    : phase === 'processing'
                    ? 'bg-vf-habits/20 text-vf-habits'
                    : 'bg-vf-surface2 text-vf-habits border border-vf-habits/30'
                }`}
                whileTap={{ scale: 0.95 }}
                onClick={phase === 'idle' ? startRecording : undefined}
                animate={phase === 'recording' ? { scale: [1, 1.05, 1] } : {}}
                transition={phase === 'recording' ? { duration: 0.8, repeat: Infinity } : {}}
              >
                {phase === 'processing' ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}>
                    <Brain size={28} />
                  </motion.div>
                ) : (
                  <Mic size={28} />
                )}
              </motion.button>
            </div>

            {/* Status text */}
            <div className="text-center space-y-1">
              {phase === 'idle' && (
                <>
                  <p className="text-sm font-bold text-vf-text">Tap to start recording</p>
                  <p className="text-xs text-vf-dim">Describe what you ate naturally</p>
                </>
              )}
              {phase === 'recording' && (
                <>
                  <p className="text-sm font-bold text-vf-habits">Listening...</p>
                  <p className="text-xs text-vf-dim">Speak now - describe your meal</p>
                  {/* Waveform bars */}
                  <div className="flex items-end justify-center gap-1 h-8 mt-3">
                    {Array.from({ length: 16 }, (_, i) => (
                      <motion.div
                        key={i}
                        className="w-1 rounded-full bg-vf-habits"
                        animate={{ height: [4, Math.random() * 24 + 8, 4] }}
                        transition={{ duration: 0.4 + Math.random() * 0.4, repeat: Infinity, delay: i * 0.05 }}
                      />
                    ))}
                  </div>
                </>
              )}
              {phase === 'processing' && (
                <>
                  <p className="text-sm font-bold text-vf-text">Processing speech...</p>
                  <p className="text-xs text-vf-dim">Parsing food items and nutrients</p>
                </>
              )}
            </div>
          </div>
        )}

        {/* Results Phase */}
        {phase === 'results' && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Transcript card */}
            <div className="crystal-card p-4">
              <div className="flex items-center gap-2 mb-2">
                <Volume2 size={14} className="text-vf-habits" />
                <span className="text-[10px] font-bold text-vf-muted uppercase tracking-wider">Transcription</span>
              </div>
              <p className="text-sm text-vf-secondary italic leading-relaxed">
                "{voiceTranscript}"
              </p>
            </div>

            {/* Parsed items header */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Sparkles size={14} className="text-vf-habits" />
                <span className="text-xs font-bold text-vf-text">{voiceParsedItems.length} items parsed</span>
                <span className="text-[10px] text-vf-dim font-mono">{totalCal} cal total</span>
              </div>
              <button
                onClick={handleAddAll}
                className="px-3 py-1.5 rounded-lg bg-vf-habits/15 text-vf-habits text-[10px] font-bold flex items-center gap-1"
              >
                <Plus size={12} /> Add All
              </button>
            </div>

            {/* Parsed food items */}
            {voiceParsedItems.map((item, i) => (
              <motion.div
                key={i}
                className="crystal-card p-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <span className="text-sm font-bold text-vf-text">{item.name}</span>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs text-vf-habits font-bold font-mono">{item.cal} cal</span>
                      <div className="flex gap-2 text-[10px] text-vf-dim font-mono">
                        <span>P:{item.protein}g</span>
                        <span>C:{item.carbs}g</span>
                        <span>F:{item.fat}g</span>
                      </div>
                    </div>
                  </div>
                  <button
                    onClick={() => handleAddItem(item, i)}
                    disabled={addedItems[i]}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-2 transition-colors ${
                      addedItems[i]
                        ? 'bg-vf-habits/30 text-vf-habits'
                        : 'bg-vf-habits/15 text-vf-habits'
                    }`}
                  >
                    {addedItems[i] ? <Check size={16} /> : <Plus size={16} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </ModalOverlay>
  )
}
