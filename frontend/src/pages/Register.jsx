import { useState, useCallback } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { User, Mail, Lock, ChevronDown, GraduationCap } from 'lucide-react'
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

const ROLES = [
  { value: 'LEARNER', label: '🎓 Learner', desc: 'Enroll and learn from courses' },
  { value: 'ADMIN', label: '⚙️ Admin', desc: 'Manage platform and content' },
]

const validate = (form) => {
  const errs = {}
  if (!form.name.trim()) errs.name = 'Full name is required'
  else if (form.name.trim().length < 2) errs.name = 'Name must be at least 2 characters'
  if (!form.email) errs.email = 'Email is required'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Enter a valid email'
  if (!form.password) errs.password = 'Password is required'
  else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters'
  if (!form.confirmPassword) errs.confirmPassword = 'Please confirm your password'
  else if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match'
  return errs
}

const Register = () => {
  const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '', role: 'LEARNER' })
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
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
      const { confirmPassword, ...registrationData } = form
      const response = await api.post('/auth/register', registrationData)
      const { token, user } = response.data
      login(token, user)
      setToast({ message: `Account created! Welcome to LearnSphere 🎉`, type: 'success' })
      setTimeout(() => {
        if (user.role === 'LEARNER') navigate('/learner/dashboard')
        else navigate('/admin/dashboard')
      }, 900)
    } catch (err) {
      setToast({ message: err.response?.data?.error || 'Registration failed. Please try again.', type: 'error' })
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
            <div className="text-center mb-7">
              <motion.div
                initial={{ scale: 0.7, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.1, type: 'spring', stiffness: 260, damping: 20 }}
                className="inline-flex w-14 h-14 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-2xl items-center justify-center shadow-lg shadow-indigo-200 mb-4"
              >
                <GraduationCap size={28} className="text-white" />
              </motion.div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">Create account</h2>
              <p className="text-gray-500 text-sm">Start your learning journey today</p>
            </div>

            {/* Social logins */}
            <div className="space-y-2.5 mb-6">
              <SocialButton provider="google" />
              <SocialButton provider="github" />
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-px bg-gray-100" />
              <span className="text-xs text-gray-400 font-medium">or register with email</span>
              <div className="flex-1 h-px bg-gray-100" />
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} noValidate>
              <InputField
                label="Full name"
                name="name"
                type="text"
                value={form.name}
                onChange={handleChange}
                placeholder="Jane Smith"
                icon={User}
                error={errors.name}
                required
                autoComplete="name"
              />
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
                placeholder="Min. 6 characters"
                icon={Lock}
                error={errors.password}
                required
                autoComplete="new-password"
              />
              <InputField
                label="Confirm password"
                name="confirmPassword"
                type="password"
                value={form.confirmPassword}
                onChange={handleChange}
                placeholder="Re-enter your password"
                icon={Lock}
                error={errors.confirmPassword}
                required
                autoComplete="new-password"
              />

              {/* Role selector */}
              <div className="mb-5">
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  I am joining as <span className="text-red-500">*</span>
                </label>
                <div className="relative">
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full appearance-none py-3 pl-4 pr-10 text-sm rounded-xl border border-gray-200 bg-white/80 text-gray-900 focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100 hover:border-gray-300 transition-all duration-200 cursor-pointer"
                    aria-label="Select your role"
                  >
                    {ROLES.map((r) => (
                      <option key={r.value} value={r.value}>{r.label} — {r.desc}</option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-3.5 flex items-center pointer-events-none">
                    <ChevronDown size={16} className="text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Terms */}
              <p className="text-xs text-gray-400 mb-5 leading-relaxed">
                By creating an account you agree to our{' '}
                <button type="button" className="text-indigo-500 hover:text-indigo-600 underline underline-offset-2 focus:outline-none">Terms of Service</button>
                {' '}and{' '}
                <button type="button" className="text-indigo-500 hover:text-indigo-600 underline underline-offset-2 focus:outline-none">Privacy Policy</button>.
              </p>

              <AuthButton type="submit" loading={loading}>
                Create Account
              </AuthButton>
            </form>

            <p className="text-center mt-6 text-sm text-gray-500">
              Already have an account?{' '}
              <Link to="/login" className="text-indigo-600 hover:text-indigo-700 font-semibold transition-colors">
                Sign in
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

export default Register
