import { useEffect, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { GraduationCap, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react'
import { useAuth } from '../context/AuthContext'

const OAuthCallback = () => {
  const [searchParams] = useSearchParams()
  const { login } = useAuth()
  const navigate = useNavigate()
  const [status, setStatus] = useState('loading') // 'loading' | 'success' | 'error'
  const [errorMsg, setErrorMsg] = useState('')

  useEffect(() => {
    const token = searchParams.get('token')
    const userParam = searchParams.get('user')
    const err = searchParams.get('error')

    if (err) {
      setStatus('error')
      setErrorMsg('OAuth sign-in was cancelled or failed. Redirecting back…')
      setTimeout(() => navigate('/login'), 2500)
      return
    }

    if (token && userParam) {
      try {
        const user = JSON.parse(decodeURIComponent(userParam))
        login(token, user)
        setStatus('success')
        setTimeout(() => {
          if (user.role === 'LEARNER') navigate('/learner/dashboard')
          else navigate('/admin/dashboard')
        }, 1000)
      } catch {
        setStatus('error')
        setErrorMsg('Failed to process your sign-in. Redirecting back…')
        setTimeout(() => navigate('/login'), 2500)
      }
    } else {
      setStatus('error')
      setErrorMsg('No authentication data received. Redirecting back…')
      setTimeout(() => navigate('/login'), 2500)
    }
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-950 via-violet-900 to-blue-900 flex items-center justify-center px-4">
      <motion.div
        initial={{ opacity: 0, scale: 0.93, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-5 max-w-sm w-full text-center"
      >
        {/* Logo */}
        <div className="w-14 h-14 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/50">
          <GraduationCap size={28} className="text-white" />
        </div>

        <div className="space-y-1">
          <h2 className="text-white font-bold text-xl">LearnSphere</h2>
          <p className="text-indigo-200/70 text-sm">AI eLearning Platform</p>
        </div>

        {/* Divider */}
        <div className="w-12 h-px bg-white/20" />

        {/* Status */}
        {status === 'loading' && (
          <div className="flex flex-col items-center gap-3">
            <Loader2 size={32} className="animate-spin text-indigo-300" />
            <div>
              <p className="text-white font-semibold text-lg">Signing you in…</p>
              <p className="text-indigo-200/60 text-sm mt-1">Setting up your account</p>
            </div>
          </div>
        )}

        {status === 'success' && (
          <div className="flex flex-col items-center gap-3">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <CheckCircle2 size={36} className="text-emerald-400" />
            </motion.div>
            <div>
              <p className="text-white font-semibold text-lg">You&apos;re in!</p>
              <p className="text-indigo-200/60 text-sm mt-1">Redirecting to your dashboard…</p>
            </div>
          </div>
        )}

        {status === 'error' && (
          <div className="flex flex-col items-center gap-3">
            <AlertCircle size={36} className="text-red-400" />
            <div>
              <p className="text-white font-semibold text-lg">Sign-in failed</p>
              <p className="text-indigo-200/60 text-sm mt-1">{errorMsg}</p>
            </div>
          </div>
        )}
      </motion.div>
    </div>
  )
}

export default OAuthCallback
