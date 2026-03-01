import { motion } from 'framer-motion'
import { Brain, BookOpen, BarChart3, Users, GraduationCap } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'AI-Personalized Learning',
    description: 'Adaptive paths tailored to your pace and style',
    gradient: 'from-blue-400/20 to-indigo-400/20',
    iconColor: 'text-blue-300',
  },
  {
    icon: BookOpen,
    title: 'Rich Course Library',
    description: '500+ expert-crafted courses across all domains',
    gradient: 'from-violet-400/20 to-purple-400/20',
    iconColor: 'text-violet-300',
  },
  {
    icon: BarChart3,
    title: 'Progress Analytics',
    description: 'Real-time insights on your learning journey',
    gradient: 'from-indigo-400/20 to-blue-400/20',
    iconColor: 'text-indigo-300',
  },
  {
    icon: Users,
    title: 'Multi-role Access',
    description: 'Learners, Instructors & Admins on one platform',
    gradient: 'from-purple-400/20 to-violet-400/20',
    iconColor: 'text-purple-300',
  },
]

const stats = [
  { value: '10k+', label: 'Learners' },
  { value: '500+', label: 'Courses' },
  { value: '95%', label: 'Satisfaction' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
}

const BrandPanel = () => {
  return (
    <div className="relative hidden lg:flex flex-col justify-between h-full min-h-screen bg-gradient-to-br from-indigo-950 via-violet-900 to-blue-900 px-12 py-12 overflow-hidden">

      {/* Ambient background blobs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 bg-violet-600/25 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 -right-40 w-[28rem] h-[28rem] bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-24 left-1/3 w-80 h-80 bg-blue-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/4 left-1/4 w-48 h-48 bg-purple-500/15 rounded-full blur-2xl pointer-events-none" />

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 flex flex-col h-full"
      >
        {/* Logo */}
        <motion.div variants={itemVariants} className="flex items-center gap-3 mb-14">
          <div className="w-11 h-11 bg-gradient-to-br from-indigo-400 to-violet-500 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-900/50">
            <GraduationCap size={24} className="text-white" />
          </div>
          <div>
            <span className="text-white font-bold text-xl tracking-tight">LearnSphere</span>
            <p className="text-indigo-300/80 text-xs font-medium tracking-widest uppercase mt-0.5">AI eLearning Platform</p>
          </div>
        </motion.div>

        {/* Headline */}
        <div className="flex-1">
          <motion.p variants={itemVariants} className="text-indigo-300 text-sm font-semibold tracking-widest uppercase mb-4">
            Learn smarter. Grow faster.
          </motion.p>

          <motion.h1 variants={itemVariants} className="text-white font-extrabold text-4xl xl:text-5xl leading-tight mb-5">
            Unlock Your{' '}
            <span className="bg-gradient-to-r from-indigo-300 via-violet-300 to-blue-300 bg-clip-text text-transparent">
              Full Potential
            </span>
            <br />with AI Learning
          </motion.h1>

          <motion.p variants={itemVariants} className="text-indigo-200/75 text-base leading-relaxed max-w-sm mb-10">
            Join thousands of learners and instructors on a platform that adapts to you — powered by AI, built for results.
          </motion.p>

          {/* Feature grid */}
          <motion.div variants={containerVariants} className="grid grid-cols-2 gap-3 mb-10">
            {features.map((feat) => {
              const Icon = feat.icon
              return (
                <motion.div
                  key={feat.title}
                  variants={itemVariants}
                  className={`bg-gradient-to-br ${feat.gradient} border border-white/10 rounded-2xl p-4 backdrop-blur-sm hover:border-white/20 transition-all duration-300 cursor-default group`}
                >
                  <div className="mb-2">
                    <Icon size={20} className={`${feat.iconColor} group-hover:scale-110 transition-transform duration-200`} />
                  </div>
                  <h3 className="text-white text-sm font-semibold mb-1">{feat.title}</h3>
                  <p className="text-indigo-200/60 text-xs leading-relaxed">{feat.description}</p>
                </motion.div>
              )
            })}
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div variants={itemVariants} className="border-t border-white/10 pt-6">
          <div className="flex items-center gap-8">
            {stats.map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-white font-bold text-2xl">{stat.value}</div>
                <div className="text-indigo-300/70 text-xs mt-0.5">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default BrandPanel
