import { motion } from 'framer-motion'
import { Loader2 } from 'lucide-react'

const AuthButton = ({
  children,
  type = 'button',
  onClick,
  loading = false,
  disabled = false,
  variant = 'primary',
  className = '',
  icon: Icon,
}) => {
  const base =
    'relative w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:cursor-not-allowed select-none'

  const variants = {
    primary:
      'bg-gradient-to-r from-indigo-600 via-violet-600 to-purple-600 text-white focus:ring-indigo-500 hover:shadow-lg hover:shadow-indigo-200',
    outline:
      'border border-gray-200 bg-white text-gray-700 focus:ring-indigo-300 hover:border-gray-300 hover:bg-gray-50',
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      whileHover={{ scale: disabled || loading ? 1 : 1.015, y: disabled || loading ? 0 : -1 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.985 }}
      className={`${base} ${variants[variant]} ${
        (disabled || loading) ? 'opacity-60' : ''
      } ${className}`}
    >
      {loading ? (
        <>
          <Loader2 size={16} className="animate-spin" />
          <span>Please wait…</span>
        </>
      ) : (
        <>
          {Icon && <Icon size={16} />}
          {children}
        </>
      )}
    </motion.button>
  )
}

export default AuthButton
