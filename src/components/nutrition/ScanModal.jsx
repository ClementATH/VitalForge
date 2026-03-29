import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Camera, X, Brain, Sparkles, Check, Plus, Shield } from 'lucide-react'
import ModalOverlay from './ModalOverlay'

// Analyze food image using Claude Vision API
async function analyzeFood(imageDataUrl) {
  const res = await fetch('/api/analyze-meal', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ image: imageDataUrl }),
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.error || `Analysis failed (${res.status})`)
  }
  const data = await res.json()
  return data.items || []
}

// Analyzing text steps animation
function AnalyzingText() {
  const [step, setStep] = useState(0)
  const steps = ['Identifying foods...', 'Estimating portions...', 'Calculating macros...']
  useEffect(() => {
    const interval = setInterval(() => {
      setStep(s => (s < steps.length - 1 ? s + 1 : s))
    }, 700)
    return () => clearInterval(interval)
  }, [])
  return (
    <div className="space-y-1 text-center">
      <p className="text-sm font-bold text-vf-text">Analyzing your meal</p>
      <AnimatePresence mode="wait">
        <motion.p
          key={step}
          className="text-xs text-vf-nutrition"
          initial={{ opacity: 0, y: 4 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -4 }}
        >
          {steps[step]}
        </motion.p>
      </AnimatePresence>
    </div>
  )
}

export default function ScanModal({ isOpen, onClose, addMealItem, addToast }) {
  const [phase, setPhase] = useState('camera') // camera | analyzing | results | error
  const [addedItems, setAddedItems] = useState({})
  const [capturedImage, setCapturedImage] = useState(null)
  const [detectedItems, setDetectedItems] = useState([])
  const [cameraReady, setCameraReady] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)
  const streamRef = useRef(null)

  // Start camera when modal opens
  useEffect(() => {
    if (isOpen) {
      setPhase('camera')
      setAddedItems({})
      setCapturedImage(null)
      setDetectedItems([])
      setCameraReady(false)
      startCamera()
    } else {
      stopCamera()
    }
    return () => stopCamera()
  }, [isOpen])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 960 } },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        videoRef.current.onloadedmetadata = () => {
          videoRef.current.play()
          setCameraReady(true)
        }
      }
    } catch (err) {
      console.error('Camera access denied:', err)
      setPhase('error')
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    setCameraReady(false)
  }

  const capturePhoto = async () => {
    if (!videoRef.current || !canvasRef.current) return
    const video = videoRef.current
    const canvas = canvasRef.current
    canvas.width = video.videoWidth
    canvas.height = video.videoHeight
    const ctx = canvas.getContext('2d')
    ctx.drawImage(video, 0, 0)
    const dataUrl = canvas.toDataURL('image/jpeg', 0.85)
    setCapturedImage(dataUrl)
    stopCamera()

    // Transition to analyzing phase and call real AI
    setPhase('analyzing')
    try {
      const results = await analyzeFood(dataUrl)
      if (results.length === 0) {
        addToast('No food items detected — try a clearer photo', 'error')
        retakePhoto()
        return
      }
      setDetectedItems(results)
      setPhase('results')
    } catch (err) {
      console.error('Food analysis failed:', err)
      addToast(err.message || 'Failed to analyze food', 'error')
      retakePhoto()
    }
  }

  const retakePhoto = () => {
    setCapturedImage(null)
    setDetectedItems([])
    setAddedItems({})
    setPhase('camera')
    setCameraReady(false)
    startCamera()
  }

  const totalMacros = detectedItems.reduce(
    (acc, item) => ({
      cal: acc.cal + item.cal,
      protein: acc.protein + item.protein,
      carbs: acc.carbs + item.carbs,
      fat: acc.fat + item.fat,
    }),
    { cal: 0, protein: 0, carbs: 0, fat: 0 }
  )

  const handleAddItem = (item, index) => {
    addMealItem(4, { name: item.name, cal: item.cal, protein: item.protein, carbs: item.carbs, fat: item.fat })
    addToast(`Added ${item.name}`, 'success')
    setAddedItems(prev => ({ ...prev, [index]: true }))
  }

  const handleAddAll = () => {
    detectedItems.forEach((item, i) => {
      if (!addedItems[i]) {
        addMealItem(4, { name: item.name, cal: item.cal, protein: item.protein, carbs: item.carbs, fat: item.fat })
        setAddedItems(prev => ({ ...prev, [i]: true }))
      }
    })
    addToast('All items added to Dinner', 'success')
  }

  const handleClose = () => {
    stopCamera()
    onClose()
  }

  return (
    <ModalOverlay isOpen={isOpen} onClose={handleClose}>
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/[0.06]">
        <div className="flex items-center gap-2">
          <Camera size={18} className="text-vf-nutrition" />
          <span className="text-sm font-display font-bold text-vf-text">AI Meal Scan</span>
        </div>
        <button onClick={handleClose} className="w-8 h-8 rounded-full bg-vf-surface2 flex items-center justify-center">
          <X size={16} className="text-vf-dim" />
        </button>
      </div>

      {/* Hidden canvas for capturing frames */}
      <canvas ref={canvasRef} className="hidden" />

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* ── Camera Phase: Live viewfinder ── */}
        {phase === 'camera' && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="relative aspect-[4/3] rounded-2xl bg-black overflow-hidden">
              {/* Live camera feed */}
              <video
                ref={videoRef}
                autoPlay
                playsInline
                muted
                className="absolute inset-0 w-full h-full object-cover"
              />

              {/* Loading state while camera initializes */}
              {!cameraReady && (
                <div className="absolute inset-0 flex flex-col items-center justify-center bg-vf-surface1 z-10">
                  <motion.div
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <Camera size={36} className="text-vf-nutrition" />
                  </motion.div>
                  <span className="text-xs text-vf-dim font-bold mt-3">Starting camera...</span>
                </div>
              )}

              {/* Viewfinder overlay with corner brackets */}
              {cameraReady && (
                <div className="absolute inset-4 z-10 pointer-events-none">
                  <div className="absolute top-0 left-0 w-10 h-10 border-t-2 border-l-2 border-vf-nutrition rounded-tl-lg" />
                  <div className="absolute top-0 right-0 w-10 h-10 border-t-2 border-r-2 border-vf-nutrition rounded-tr-lg" />
                  <div className="absolute bottom-0 left-0 w-10 h-10 border-b-2 border-l-2 border-vf-nutrition rounded-bl-lg" />
                  <div className="absolute bottom-0 right-0 w-10 h-10 border-b-2 border-r-2 border-vf-nutrition rounded-br-lg" />

                  {/* Scanning line */}
                  <motion.div
                    className="absolute left-2 right-2 h-0.5 bg-gradient-to-r from-transparent via-vf-nutrition to-transparent"
                    initial={{ top: '10%' }}
                    animate={{ top: ['10%', '85%', '10%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                  />
                </div>
              )}
            </div>

            {/* Capture button */}
            {cameraReady && (
              <motion.div
                className="flex flex-col items-center gap-3"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-xs text-vf-dim font-bold">Position your meal in the frame</span>
                <button
                  onClick={capturePhoto}
                  className="w-16 h-16 rounded-full bg-vf-nutrition/20 border-[3px] border-vf-nutrition flex items-center justify-center tap-bounce active:scale-90 transition-transform"
                >
                  <div className="w-12 h-12 rounded-full bg-vf-nutrition flex items-center justify-center">
                    <Camera size={22} className="text-vf-bg" />
                  </div>
                </button>
                <span className="text-[10px] text-vf-muted">Tap to scan</span>
              </motion.div>
            )}
          </motion.div>
        )}

        {/* ── Analyzing Phase: Show captured photo + AI animation ── */}
        {phase === 'analyzing' && (
          <motion.div
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            {/* Captured image with scan overlay */}
            {capturedImage && (
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                <img src={capturedImage} alt="Captured meal" className="w-full h-full object-cover" />
                {/* Scan overlay */}
                <div className="absolute inset-0 bg-black/30">
                  <motion.div
                    className="absolute left-0 right-0 h-1 bg-gradient-to-r from-transparent via-vf-nutrition to-transparent"
                    initial={{ top: '0%' }}
                    animate={{ top: ['0%', '100%', '0%'] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'linear' }}
                  />
                  {/* Detection boxes appearing */}
                  <motion.div
                    className="absolute top-[15%] left-[10%] w-[35%] h-[30%] border border-vf-nutrition/60 rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 0.6, 1], scale: 1 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                  />
                  <motion.div
                    className="absolute top-[25%] right-[12%] w-[30%] h-[35%] border border-vf-nutrition/60 rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 0.6, 1], scale: 1 }}
                    transition={{ delay: 0.9, duration: 0.8 }}
                  />
                  <motion.div
                    className="absolute bottom-[20%] left-[25%] w-[40%] h-[25%] border border-vf-nutrition/60 rounded-lg"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: [0, 1, 0.6, 1], scale: 1 }}
                    transition={{ delay: 1.3, duration: 0.8 }}
                  />
                </div>
              </div>
            )}

            {/* AI analyzing indicator */}
            <div className="flex flex-col items-center gap-3">
              <motion.div
                className="w-12 h-12 rounded-full bg-vf-nutrition/15 flex items-center justify-center"
                animate={{ scale: [1, 1.12, 1] }}
                transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                <Brain size={22} className="text-vf-nutrition" />
              </motion.div>
              <AnalyzingText />
              <div className="flex gap-1.5">
                {[0, 1, 2].map(i => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 rounded-full bg-vf-nutrition"
                    animate={{ opacity: [0.2, 1, 0.2] }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.3 }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* ── Results Phase ── */}
        {phase === 'results' && (
          <motion.div
            className="space-y-3"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
          >
            {/* Thumbnail of captured photo */}
            {capturedImage && (
              <div className="relative h-24 rounded-xl overflow-hidden mb-2">
                <img src={capturedImage} alt="Scanned meal" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-2 left-3 flex items-center gap-1.5">
                  <Check size={12} className="text-vf-nutrition" />
                  <span className="text-[10px] font-bold text-white">Scan complete</span>
                </div>
                <button
                  onClick={retakePhoto}
                  className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-black/50 backdrop-blur-sm text-[10px] font-bold text-white flex items-center gap-1"
                >
                  <Camera size={10} /> Retake
                </button>
              </div>
            )}

            {/* Summary card */}
            <div className="crystal-card p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <Sparkles size={14} className="text-vf-nutrition" />
                  <span className="text-xs font-bold text-vf-text">{detectedItems.length} items detected</span>
                </div>
                <button
                  onClick={handleAddAll}
                  className="px-3 py-1.5 rounded-lg bg-vf-nutrition/15 text-vf-nutrition text-[10px] font-bold flex items-center gap-1"
                >
                  <Plus size={12} /> Add All
                </button>
              </div>
              <div className="flex gap-4">
                <div className="text-center">
                  <div className="text-lg font-display font-black text-vf-text font-mono">{totalMacros.cal}</div>
                  <div className="text-[9px] text-vf-muted font-bold">CAL</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-display font-black text-vf-accent font-mono">{totalMacros.protein}g</div>
                  <div className="text-[9px] text-vf-muted font-bold">PROTEIN</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-display font-black text-vf-habits font-mono">{totalMacros.carbs}g</div>
                  <div className="text-[9px] text-vf-muted font-bold">CARBS</div>
                </div>
                <div className="text-center">
                  <div className="text-lg font-display font-black text-vf-workout font-mono">{totalMacros.fat}g</div>
                  <div className="text-[9px] text-vf-muted font-bold">FAT</div>
                </div>
              </div>
            </div>

            {/* Individual items */}
            {detectedItems.map((item, i) => (
              <motion.div
                key={i}
                className="crystal-card p-3"
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-vf-text truncate">{item.name}</span>
                      <span className="px-1.5 py-0.5 rounded bg-vf-nutrition/10 text-vf-nutrition text-[9px] font-bold shrink-0">
                        {item.confidence}%
                      </span>
                    </div>
                    <div className="flex gap-3 mt-1">
                      <span className="text-xs text-vf-nutrition font-bold font-mono">{item.cal} cal</span>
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
                        ? 'bg-vf-nutrition/30 text-vf-nutrition'
                        : 'bg-vf-nutrition/15 text-vf-nutrition'
                    }`}
                  >
                    {addedItems[i] ? <Check size={16} /> : <Plus size={16} />}
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* ── Error Phase: Camera permission denied ── */}
        {phase === 'error' && (
          <motion.div
            className="flex flex-col items-center py-10 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <div className="w-16 h-16 rounded-full bg-vf-workout/15 flex items-center justify-center">
              <Shield size={28} className="text-vf-workout" />
            </div>
            <div className="text-center space-y-2">
              <p className="text-sm font-bold text-vf-text">Camera Access Required</p>
              <p className="text-xs text-vf-dim max-w-[260px] leading-relaxed">
                To scan your meals, please allow camera access in your browser settings and try again.
              </p>
            </div>
            <div className="flex gap-3 mt-2">
              <button
                onClick={() => { setPhase('camera'); startCamera() }}
                className="px-5 py-2.5 rounded-xl bg-vf-nutrition/15 text-vf-nutrition text-xs font-bold tap-bounce"
              >
                Try Again
              </button>
              <button
                onClick={handleClose}
                className="px-5 py-2.5 rounded-xl bg-vf-surface2 text-vf-dim text-xs font-bold tap-bounce"
              >
                Close
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </ModalOverlay>
  )
}
