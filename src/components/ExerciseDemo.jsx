import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Info, Dumbbell, Target } from 'lucide-react'
import { getExerciseImage, SPRING_SMOOTH } from '../lib/animations'

export default function ExerciseDemo({ exercise, onClose }) {
  const [frame, setFrame] = useState(0)
  const [isPlaying, setIsPlaying] = useState(true)
  const [imageLoaded, setImageLoaded] = useState(false)
  const [imageError, setImageError] = useState(false)

  // Animate between frame 0 and 1 to simulate exercise movement
  useEffect(() => {
    if (!isPlaying || !exercise?.imageId || imageError) return
    const interval = setInterval(() => {
      setFrame(f => f === 0 ? 1 : 0)
    }, 800)
    return () => clearInterval(interval)
  }, [isPlaying, exercise?.imageId, imageError])

  if (!exercise) return null

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-md flex flex-col"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 40, opacity: 0 }}
        transition={SPRING_SMOOTH}
        className="flex-1 flex flex-col max-w-lg mx-auto w-full"
        onClick={e => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 pt-5 pb-3">
          <div className="flex-1 min-w-0">
            <h2 className="text-lg font-display font-black text-white truncate">{exercise.name}</h2>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-vf-workout/15 text-vf-workout font-bold uppercase tracking-wider border border-vf-workout/20">
                {exercise.muscle}
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-white/60 font-bold uppercase tracking-wider">
                {exercise.type}
              </span>
              {exercise.equipment && (
                <span className="text-[10px] text-white/40">{exercise.equipment}</span>
              )}
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0 ml-3"
          >
            <X size={18} className="text-white" />
          </button>
        </div>

        {/* Video/Animation Area */}
        <div className="flex-1 flex items-center justify-center px-5 py-4">
          <div
            className="relative w-full max-w-[320px] aspect-square rounded-3xl overflow-hidden bg-vf-surface2 border border-white/[0.06]"
            onClick={() => setIsPlaying(p => !p)}
          >
            {exercise.imageId && !imageError ? (
              <>
                <img
                  key={frame}
                  src={getExerciseImage(exercise.imageId, frame)}
                  alt={`${exercise.name} - frame ${frame + 1}`}
                  className="w-full h-full object-cover transition-opacity duration-300"
                  onLoad={() => setImageLoaded(true)}
                  onError={() => setImageError(true)}
                />

                {/* Play/Pause indicator */}
                <AnimatePresence>
                  {!isPlaying && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute inset-0 flex items-center justify-center bg-black/40"
                    >
                      <div className="text-white text-xs font-bold uppercase tracking-wider bg-black/60 px-4 py-2 rounded-full">
                        Paused — Tap to play
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Frame indicator */}
                <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5">
                  {[0, 1].map(f => (
                    <div key={f} className={`w-2 h-2 rounded-full transition-all ${
                      frame === f ? 'bg-white scale-110' : 'bg-white/30'
                    }`} />
                  ))}
                </div>
              </>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center gap-3">
                <Dumbbell size={48} className="text-vf-muted" />
                <p className="text-sm text-vf-dim font-medium">No demo available</p>
              </div>
            )}
          </div>
        </div>

        {/* Info Section */}
        <div className="px-5 pb-8 space-y-4">
          {/* Secondary muscles */}
          {exercise.secondary?.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Target size={12} className="text-vf-accent shrink-0" />
              <span className="text-[10px] font-bold text-vf-dim uppercase tracking-wider">Also targets:</span>
              {exercise.secondary.map(m => (
                <span key={m} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-white/60 font-medium">{m}</span>
              ))}
            </div>
          )}

          {/* Form Tips */}
          {exercise.tips?.length > 0 && (
            <div className="crystal-card p-4 space-y-2.5">
              <div className="flex items-center gap-2">
                <Info size={14} className="text-vf-accent" />
                <span className="text-xs font-bold text-white">Form Tips</span>
              </div>
              {exercise.tips.map((tip, i) => (
                <div key={i} className="flex gap-2">
                  <span className="text-[10px] font-bold text-vf-accent mt-0.5 shrink-0">{i + 1}.</span>
                  <p className="text-[11px] text-white/70 leading-relaxed">{tip}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}
