import { useState, useEffect } from 'react'
import { useAuth } from '../context/AuthContext'
import LearnerSidebar from '../components/LearnerSidebar'
import { Card } from '../components/ui'
import { Menu, Mail, Shield, Calendar, Trophy, BookOpen, Target, TrendingUp } from 'lucide-react'
import api from '../services/api'

const LearnerProfile = () => {
  const { user } = useAuth()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [stats, setStats] = useState(null)
  const [enrollments, setEnrollments] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, enrollRes] = await Promise.all([
          api.get('/reporting/learner/dashboard'),
          api.get('/enrollments/my')
        ])
        setStats(statsRes.data)
        setEnrollments(enrollRes.data)
      } catch (err) {
        console.error('Failed to load profile data', err)
      }
    }
    fetchData()
  }, [])

  const completedCount = enrollments.filter(e => e.status === 'COMPLETED').length
  const activeCount = enrollments.filter(e => e.status === 'ACTIVE').length

  return (
    <div className="min-h-screen page-bg flex">
      <LearnerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      <div className="flex-1 md:ml-64 min-h-screen">
        <header className="premium-header px-4 md:px-8 py-5 sticky top-0 z-30">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="md:hidden p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
            >
              <Menu size={22} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
              <p className="text-sm text-gray-500 mt-0.5 hidden sm:block">Your account information</p>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8 max-w-4xl mx-auto">
          {/* Profile Hero */}
          <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden mb-6 animate-fade-in-up">
            {/* Cover gradient */}
            <div className="h-32 gradient-bg relative">
              <div className="absolute -bottom-12 -right-8 w-40 h-40 bg-white/[0.06] rounded-full blur-2xl"></div>
              <div className="absolute -top-8 -left-8 w-32 h-32 bg-purple-400/10 rounded-full blur-2xl"></div>
            </div>
            
            {/* Profile info */}
            <div className="px-8 pb-8 -mt-12 relative z-10">
              <div className="flex flex-col sm:flex-row items-start sm:items-end space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="w-24 h-24 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center text-white font-black text-4xl shadow-xl ring-4 ring-white">
                  {user?.name?.charAt(0).toUpperCase()}
                </div>
                <div className="flex-1 pt-2">
                  <h2 className="text-2xl font-bold text-gray-900">{user?.name}</h2>
                  <div className="flex items-center flex-wrap gap-3 mt-2">
                    <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-indigo-50 text-indigo-700 rounded-lg text-xs font-semibold border border-indigo-100">
                      <Shield size={12} />
                      <span>{user?.role}</span>
                    </span>
                    {stats && (
                      <span className="inline-flex items-center space-x-1.5 px-3 py-1 bg-amber-50 text-amber-700 rounded-lg text-xs font-semibold border border-amber-100">
                        <Trophy size={12} />
                        <span>{stats.badge}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Info & Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6 stagger-children">
            {/* Account Details */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
              <h3 className="text-sm font-bold text-gray-900 mb-5 uppercase tracking-wider">Account Details</h3>
              <div className="space-y-4">
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 bg-blue-50 rounded-lg flex items-center justify-center">
                    <Mail size={16} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Email</p>
                    <p className="text-sm font-semibold text-gray-900">{user?.email}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 bg-indigo-50 rounded-lg flex items-center justify-center">
                    <Shield size={16} className="text-indigo-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Role</p>
                    <p className="text-sm font-semibold text-gray-900">{user?.role}</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3 p-3 bg-gray-50 rounded-xl">
                  <div className="w-9 h-9 bg-purple-50 rounded-lg flex items-center justify-center">
                    <Calendar size={16} className="text-purple-500" />
                  </div>
                  <div>
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Member Since</p>
                    <p className="text-sm font-semibold text-gray-900">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString('en-US', { month: 'long', year: 'numeric' }) : 'N/A'}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Learning Stats */}
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
              <h3 className="text-sm font-bold text-gray-900 mb-5 uppercase tracking-wider">Learning Stats</h3>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-xl border border-indigo-100/50">
                  <div className="w-9 h-9 bg-indigo-100 rounded-lg flex items-center justify-center mb-3">
                    <Trophy size={16} className="text-indigo-600" />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{stats?.totalPoints || 0}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Total Points</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-xl border border-blue-100/50">
                  <div className="w-9 h-9 bg-blue-100 rounded-lg flex items-center justify-center mb-3">
                    <BookOpen size={16} className="text-blue-600" />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{enrollments.length}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Enrolled</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-100/50">
                  <div className="w-9 h-9 bg-amber-100 rounded-lg flex items-center justify-center mb-3">
                    <Target size={16} className="text-amber-600" />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{activeCount}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Active</p>
                </div>
                <div className="p-4 bg-gradient-to-br from-emerald-50 to-green-50 rounded-xl border border-emerald-100/50">
                  <div className="w-9 h-9 bg-emerald-100 rounded-lg flex items-center justify-center mb-3">
                    <TrendingUp size={16} className="text-emerald-600" />
                  </div>
                  <p className="text-2xl font-black text-gray-900">{completedCount}</p>
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-wider">Completed</p>
                </div>
              </div>
            </div>
          </div>

          {/* Recent Courses */}
          {enrollments.length > 0 && (
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up" style={{animationDelay: '200ms'}}>
              <h3 className="text-sm font-bold text-gray-900 mb-5 uppercase tracking-wider">Recent Courses</h3>
              <div className="space-y-3">
                {enrollments.slice(0, 5).map(enrollment => (
                  <div key={enrollment.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-100 to-purple-100 rounded-lg flex items-center justify-center">
                        <BookOpen size={16} className="text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-900 line-clamp-1">{enrollment.course?.title}</p>
                        <p className="text-xs text-gray-400">{enrollment.status}</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-20 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                          style={{ width: `${enrollment.progressPercentage || 0}%` }}
                        ></div>
                      </div>
                      <span className="text-xs font-bold text-gray-500 w-10 text-right">{enrollment.progressPercentage || 0}%</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LearnerProfile
