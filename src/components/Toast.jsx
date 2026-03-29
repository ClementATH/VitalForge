import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, XCircle, Info, X } from 'lucide-react'
import { useStore } from '../hooks/useStore'

const TOAST_ICONS = {
  success: { Icon: CheckCircle, color: 'text-vf-accent', bg: 'bg-vf-accent/10', border: 'border-vf-accent/25' },
  error: { Icon: XCircle, color: 'text-vf-danger', bg: 'bg-vf-danger/10', border: 'border-vf-danger/25' },
  info: { Icon: Info, color: 'text-vf-blue', bg: 'bg-vf-blue/10', border: 'border-vf-blue/25' },
}

export default function ToastContainer() {
  const toasts = useStore(s => s.toasts)
  const removeToast = useStore(s => s.removeToast)

  return (
    <div className="fixed top-16 left-4 right-4 z-[100] space-y-2 pointer-events-none" role="status" aria-live="polite">
      <AnimatePresence>
        {toasts.map(toast => {
          const config = TOAST_ICONS[toast.type] || TOAST_ICONS.info
          const { Icon, color, bg, border } = config

          return (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              className={`crystal-card-elevated p-3 flex items-center gap-3 pointer-events-auto ${border} cursor-pointer`}
              onClick={() => removeToast(toast.id)}
            >
              <div className={`w-8 h-8 rounded-lg ${bg} flex items-center justify-center shrink-0`}>
                <Icon size={16} className={color} />
              </div>
              <span className="text-sm text-vf-text font-medium flex-1">{toast.message}</span>
              <button
                className="w-6 h-6 rounded-md flex items-center justify-center text-vf-muted hover:text-vf-dim transition-colors shrink-0"
                onClick={(e) => { e.stopPropagation(); removeToast(toast.id) }}
                aria-label="Dismiss"
              >
                <X size={12} />
              </button>
            </motion.div>
          )
        })}
      </AnimatePresence>
    </div>
  )
}
