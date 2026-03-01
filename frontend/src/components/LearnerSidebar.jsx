import { useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { Home, BookOpen, Search, LogOut, Award, TrendingUp, X, GraduationCap, Sparkles, User } from 'lucide-react'

const LearnerSidebar = ({ isOpen, onClose }) => {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, logout } = useAuth()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const handleNavigate = (path) => {
    navigate(path)
    if (onClose) onClose()
  }

  const menuItems = [
    {
      icon: Home,
      label: 'Dashboard',
      path: '/learner/dashboard',
      active: location.pathname === '/learner/dashboard'
    },
    {
      icon: BookOpen,
      label: 'My Courses',
      path: '/learner/courses',
      active: location.pathname === '/learner/courses'
    },
    {
      icon: Search,
      label: 'Explore',
      path: '/learner/explore',
      active: location.pathname === '/learner/explore'
    },
    {
      icon: TrendingUp,
      label: 'Analytics',
      path: '/learner/analytics',
      active: location.pathname === '/learner/analytics'
    },
    {
      icon: Award,
      label: 'Achievements',
      path: '/learner/achievements',
      active: location.pathname === '/learner/achievements'
    },
    {
      icon: User,
      label: 'Profile',
      path: '/learner/profile',
      active: location.pathname === '/learner/profile'
    }
  ]

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden transition-opacity duration-300"
          onClick={onClose}
        />
      )}
      
      {/* Sidebar */}
      <div className={`fixed left-0 top-0 h-screen w-64 flex flex-col z-50 transition-transform duration-300 ease-out ${
        isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
      }`}>
        {/* Dark gradient background */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-indigo-950"></div>
        {/* Subtle noise/texture overlay */}
        <div className="absolute inset-0 opacity-[0.03] bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.8),transparent_70%)]"></div>
        {/* Right border glow */}
        <div className="absolute right-0 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/20 via-purple-500/10 to-transparent"></div>
        
        {/* Logo/Brand */}
        <div className="relative p-6 flex items-center justify-between">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => handleNavigate('/learner/dashboard')}>
            <div className="w-11 h-11 bg-gradient-to-br from-indigo-500 to-violet-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30 group-hover:shadow-indigo-500/50 transition-all duration-300 group-hover:scale-105">
              <GraduationCap size={24} className="text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white tracking-tight">
                LearnSphere
              </h1>
              <div className="flex items-center space-x-1">
                <Sparkles size={10} className="text-indigo-400" />
                <p className="text-[10px] text-indigo-400 font-semibold uppercase tracking-widest">Premium</p>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="md:hidden text-gray-400 hover:text-white hover:bg-white/10 p-1.5 rounded-lg transition-all"
          >
            <X size={20} />
          </button>
        </div>

        {/* User Info Card */}
        <div className="relative mx-4 mb-6 p-4 rounded-2xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] border border-white/[0.08] group hover:border-white/[0.12] transition-all duration-300">
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          <div className="flex items-center space-x-3 relative z-10">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-violet-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-500/20 ring-2 ring-white/10">
              {user?.name?.charAt(0).toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.name}</p>
              <div className="flex items-center space-x-1.5 mt-0.5">
                <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-sm shadow-emerald-400/50"></div>
                <p className="text-[10px] text-indigo-300 font-bold uppercase tracking-wider">Online</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest px-4 mb-3">Navigation</p>
          <div className="space-y-1">
            {menuItems.map((item) => {
              const Icon = item.icon
              return (
                <button
                  key={item.path}
                  onClick={() => handleNavigate(item.path)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all duration-200 group/item relative overflow-hidden ${
                    item.active
                      ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/10 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {/* Active indicator bar */}
                  {item.active && (
                    <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-6 bg-gradient-to-b from-indigo-400 to-purple-500 rounded-r-full shadow-sm shadow-indigo-400/50"></div>
                  )}
                  <div className={`w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200 ${
                    item.active
                      ? 'bg-indigo-500/20 text-indigo-300'
                      : 'bg-transparent group-hover/item:bg-white/[0.06] text-gray-500 group-hover/item:text-gray-300'
                  }`}>
                    <Icon size={18} />
                  </div>
                  <span className={`text-sm font-medium ${item.active ? 'font-semibold' : ''}`}>{item.label}</span>
                  {item.active && (
                    <div className="ml-auto w-1.5 h-1.5 bg-indigo-400 rounded-full shadow-sm shadow-indigo-400/50"></div>
                  )}
                </button>
              )
            })}
          </div>
        </nav>

        {/* Logout */}
        <div className="relative p-4 border-t border-white/[0.06]">
          <button
            onClick={handleLogout}
            className="w-full flex items-center space-x-3 px-4 py-3 text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 group/logout"
          >
            <div className="w-9 h-9 rounded-lg flex items-center justify-center bg-transparent group-hover/logout:bg-red-500/10 transition-all duration-200">
              <LogOut size={18} className="group-hover/logout:-translate-x-0.5 transition-transform duration-200" />
            </div>
            <span className="text-sm font-medium">Logout</span>
          </button>
        </div>
      </div>
    </>
  )
}

export default LearnerSidebar
