import { useState, useCallback } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mail, Lock, GraduationCap } from 'lucide-react'
import { useAuth } from '../context/AuthContext'
import api from '../services/api'
import BrandPanel from '../components/auth/BrandPanel'
import InputField from '../components/auth/InputField'
import AuthButton from '../components/auth/AuthButton'
import SocialButton from '../components/auth/SocialButton'
import Toast from '../components/auth/Toast'

const cardVariants = {
  hidden: { opacity: 0, y: 28, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

const validate = ({ email, password }) => {
  const errs = {}
  if (!email) errs.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) errs.email = 'Enter a valid email'
  if (!password) errs.password = 'Password is required'
  else if (password.length < 6) errs.password = 'Password must be at least 6 characters'
  return errs
}

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [toast, setToast] = useState({ message: '', type: 'success' })

  const { login } = useAuth()
  const navigate = useNavigate()

  const handleChange = useCallback((e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: '' }))
  }, [errors])

  const handleSubmit = async (e) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) { setErrors(errs); return }
    setLoading(true)
    try {
      const response = await api.post('/auth/login', { email: form.email, password: form.password })
      const { token, user } = response.data
      login(token, user)
      setToast({ message: `Welcome back, ${user.name || 'User'}! 🎉`, type: 'success' })
      setTimeout(() => {
        if (user.role === 'LEARNER') navigate('/learner/dashboard')
        else navigate('/admin/dashboard')
      }, 900)
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Invalid credentials. Please try again.', type: 'error' })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Toast
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ message: '', type: toast.type })}
      />

      {/* Left — Brand */}
      <div className="lg:w-[52%] xl:w-[55%]">
        <BrandPanel />
      </div>

      {/* Right — Auth form */}
      <div className="flex-1 flex items-center justify-center px-6 py-12 bg-gray-50 overflow-y-auto">
        <div className="w-full max-w-md">

          {/* Mobile logo */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex lg:hidden items-center justify-center gap-2 mb-8"
          >
            <div className="w-9 h-9 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center">
              <GraduationCap size={20} className="text-white" />
            </div>
            <span className="font-bold text-xl text-gray-800">LearnSphere</span>
          </motion.div>

          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ boxShadow: '0 20px 60px -10px rgba(99,102,241,0.12)' }}
            className="bg-white/80 backdrop-blur-md border border-gray-100 rounded-3xl shadow-xl shadow-indigo-100/40 p-8 transition-shadow duration-300"
          >
            {/* Card header */}
            <div className="text-center mb-8">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                className="inline-flex w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl items-center justify-center shadow-lg shadow-indigo-200 mb-4"
              >
                <GraduationCap size={28} className="text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Welcome back</h2>
              <p className="text-gray-500 text-sm">Sign in to continue learning</p>
            </div>

            {/* Social logins */}
            <div className="space-y-2.5 mb-6">
              <SocialButton provider="google" />
              <SocialButton provider="github" />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-400 font-medium">or continue with email</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              <InputField
                label="Email address"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="you@company.com"
                icon={Mail}
                error={errors.email}
                required
                autoComplete="email"
              />
              <InputField
                label="Password"
                name="password"
                type="password"
                value={form.password}
                onChange={handleChange}
                placeholder="••••••••"
                icon={Lock}
                error={errors.password}
                required
                autoComplete="current-password"
              />

              {/* Remember me + Forgot */}
              <div className="flex items-center justify-between mb-6 -mt-1">
                <label className="flex items-center gap-2 cursor-pointer group select-none">
                  <input
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    className="w-4 h-4 rounded border-gray-300 text-indigo-600 focus:ring-indigo-500 cursor-pointer accent-indigo-600"
                  />
                  <span className="text-sm text-gray-600 group-hover:text-gray-800 transition-colors">Remember me</span>
                </label>
                <button
                  type="button"
                  onClick={() => setToast({ message: 'Password reset link sent to your email', type: 'success' })}
                  className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors focus:outline-none focus:underline"
                >
                  Forgot password?
                </button>
              </div>

              <AuthButton type="submit" loading={loading}>
                Sign In
              </AuthButton>
            </form>

            <p className="text-center mt-6 text-sm text-gray-500">
              Don&apos;t have an account?{' '}
              <Link to="/register" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                Create one free
              </Link>
            </p>
          </motion.div>

          <p className="text-center text-xs text-gray-400 mt-6">
            Protected by enterprise-grade security &amp; encryption
          </p>
        </div>
      </div>
    </div>
  )
}

export default Login
