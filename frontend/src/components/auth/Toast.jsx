import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, XCircle, X } from 'lucide-react'

const Toast = ({ message, type = 'success', onClose, duration = 4000 }) => {
  useEffect(() => {
    if (!message) return
    const timer = setTimeout(onClose, duration)
    return () => clearTimeout(timer)
  }, [message, duration, onClose])

  const config = {
    success: {
      icon: <CheckCircle2 size={18} className="text-emerald-500 flex-shrink-0" />,
      bg: 'bg-white border-emerald-200',
      bar: 'bg-emerald-500',
    },
    error: {
      icon: <XCircle size={18} className="text-red-500 flex-shrink-0" />,
      bg: 'bg-white border-red-200',
      bar: 'bg-red-500',
    },
  }

  const { icon, bg, bar } = config[type] || config.success

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: -20, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className={`fixed top-5 right-5 z-50 flex items-start gap-3 px-4 py-3.5 rounded-xl border shadow-xl shadow-black/10 min-w-[280px] max-w-sm ${bg}`}
          role="status"
          aria-live="polite"
        >
          {/* Progress bar */}
          <motion.div
            initial={{ scaleX: 1 }}
            animate={{ scaleX: 0 }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
            className={`absolute bottom-0 left-0 h-0.5 w-full origin-left rounded-b-xl ${bar}`}
          />

          {icon}
          <span className="text-sm text-gray-700 font-medium flex-1 pt-px">{message}</span>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors ml-1 flex-shrink-0 mt-px focus:outline-none"
            aria-label="Dismiss notification"
          >
            <X size={15} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default Toast
