import { useState, useEffect } from 'react'
import LearnerSidebar from '../components/LearnerSidebar'
import { Card, Badge } from '../components/ui'
import { Trophy, Award, Star, Target, TrendingUp, Menu, Zap, Crown, Shield } from 'lucide-react'
import api from '../services/api'

const LearnerAchievements = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const response = await api.get('/reporting/learner/dashboard')
      setStats(response.data)
    } catch (error) {
      console.error('Failed to fetch stats', error)
    } finally {
      setLoading(false)
    }
  }

  const badges = [
    { name: 'Newbie', points: 0, icon: Star, gradient: 'from-gray-400 to-gray-500', bg: 'bg-gray-50', achieved: true },
    { name: 'Explorer', points: 20, icon: Target, gradient: 'from-blue-400 to-blue-600', bg: 'bg-blue-50', achieved: stats?.totalPoints >= 20 },
    { name: 'Achiever', points: 40, icon: Award, gradient: 'from-emerald-400 to-emerald-600', bg: 'bg-emerald-50', achieved: stats?.totalPoints >= 40 },
    { name: 'Specialist', points: 60, icon: Zap, gradient: 'from-purple-400 to-purple-600', bg: 'bg-purple-50', achieved: stats?.totalPoints >= 60 },
    { name: 'Expert', points: 80, icon: Shield, gradient: 'from-orange-400 to-orange-600', bg: 'bg-orange-50', achieved: stats?.totalPoints >= 80 },
    { name: 'Master', points: 100, icon: Crown, gradient: 'from-red-400 to-red-600', bg: 'bg-red-50', achieved: stats?.totalPoints >= 100 },
    { name: 'Legend', points: 120, icon: Trophy, gradient: 'from-yellow-400 to-amber-600', bg: 'bg-yellow-50', achieved: stats?.totalPoints >= 120 }
  ]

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
              <h1 className="text-2xl font-bold text-gray-900">Achievements</h1>
              <p className="text-sm text-gray-500 mt-0.5 hidden sm:block">Track your progress and unlock badges</p>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8">
          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-14 h-14 border-[3px] border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="mt-6 text-gray-500 font-medium text-sm animate-pulse">Loading achievements...</p>
            </div>
          ) : (
            <>
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8 stagger-children">
                <div className="gradient-bg text-white rounded-2xl p-6 shadow-xl shadow-indigo-500/20 animate-fade-in-up relative overflow-hidden">
                  <div className="absolute -top-10 -right-10 w-24 h-24 bg-white/[0.06] rounded-full blur-xl"></div>
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <p className="text-indigo-200 text-[10px] font-bold uppercase tracking-widest mb-1.5">Total Points</p>
                      <p className="text-4xl font-black">{stats?.totalPoints || 0}</p>
                    </div>
                    <div className="w-12 h-12 bg-white/[0.1] rounded-xl flex items-center justify-center">
                      <Trophy size={24} className="text-white/80" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5">Completed</p>
                      <p className="text-4xl font-black text-gray-900">{stats?.completedCourses || 0}</p>
                    </div>
                    <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center">
                      <Award size={24} className="text-emerald-500" />
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gray-500 text-[10px] font-bold uppercase tracking-widest mb-1.5">Current Rank</p>
                      <p className="text-2xl font-black text-gray-900">{stats?.badge || 'Newbie'}</p>
                    </div>
                    <div className="w-12 h-12 bg-amber-50 rounded-xl flex items-center justify-center">
                      <Star size={24} className="text-amber-500" />
                    </div>
                  </div>
                </div>
              </div>

              {/* Badges Grid */}
              <div className="mb-8 animate-fade-in-up" style={{animationDelay: '200ms'}}>
                <h2 className="text-lg font-bold text-gray-900 mb-5">Badge Collection</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
                  {badges.map((badge, index) => {
                    const Icon = badge.icon
                    const isAchieved = badge.achieved
                    return (
                      <div
                        key={index}
                        className={`bg-white rounded-2xl p-5 text-center border transition-all duration-300 ${
                          isAchieved
                            ? 'border-indigo-100 shadow-md hover:shadow-lg hover:-translate-y-1'
                            : 'border-gray-100 opacity-40 grayscale'
                        }`}
                      >
                        <div className={`w-14 h-14 mx-auto rounded-xl flex items-center justify-center mb-3 ${
                          isAchieved
                            ? `bg-gradient-to-br ${badge.gradient} shadow-lg`
                            : 'bg-gray-100'
                        }`}>
                          <Icon size={26} className={isAchieved ? 'text-white' : 'text-gray-400'} />
                        </div>
                        <p className={`font-bold text-sm ${isAchieved ? 'text-gray-900' : 'text-gray-400'}`}>
                          {badge.name}
                        </p>
                        <p className="text-[10px] text-gray-400 mt-1 font-semibold">{badge.points}+ pts</p>
                      </div>
                    )
                  })}
                </div>
              </div>

              {/* Progress to Next Badge */}
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm animate-fade-in-up" style={{animationDelay: '300ms'}}>
                <h3 className="text-lg font-bold text-gray-900 mb-5">Progress to Next Level</h3>
                {stats?.totalPoints < 120 ? (
                  <>
                    <div className="flex justify-between items-center mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 gradient-bg rounded-lg flex items-center justify-center">
                          <TrendingUp size={16} className="text-white" />
                        </div>
                        <span className="text-sm font-semibold text-gray-700">{stats?.badge}</span>
                      </div>
                      <span className="text-sm font-semibold text-gray-700">
                        {
                          stats?.totalPoints < 20 ? 'Explorer' :
                          stats?.totalPoints < 40 ? 'Achiever' :
                          stats?.totalPoints < 60 ? 'Specialist' :
                          stats?.totalPoints < 80 ? 'Expert' :
                          stats?.totalPoints < 100 ? 'Master' : 'Legend'
                        }
                      </span>
                    </div>
                    <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden mb-3">
                      <div
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-600 rounded-full transition-all duration-1000"
                        style={{
                          width: `${((stats?.totalPoints % 20) / 20) * 100}%`
                        }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-500">
                      <span className="font-semibold text-indigo-600">{20 - (stats?.totalPoints % 20)}</span> more points needed to level up
                    </p>
                  </>
                ) : (
                  <div className="flex items-center space-x-3 p-4 bg-gradient-to-r from-amber-50 to-yellow-50 rounded-xl border border-amber-100">
                    <Trophy size={24} className="text-amber-500" />
                    <p className="text-amber-700 font-semibold">Congratulations! You've achieved the highest rank!</p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default LearnerAchievements
