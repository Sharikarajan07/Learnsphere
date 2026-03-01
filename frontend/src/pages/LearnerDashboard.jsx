import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LearnerSidebar from '../components/LearnerSidebar'
import { Button, Card, Badge, Progress } from '../components/ui'
import { Book, Trophy, Award, Clock, Menu, Sparkles, Zap, Target } from 'lucide-react'
import api from '../services/api'

const LearnerDashboard = () => {
  const [enrollments, setEnrollments] = useState([])
  const [allCourses, setAllCourses] = useState([])
  const [stats, setStats] = useState(null)
  const [activeTab, setActiveTab] = useState('my-courses')
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  const [searchQuery, setSearchQuery] = useState('')

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [enrollmentsRes, coursesRes, statsRes] = await Promise.all([
        api.get('/enrollments/my'),
        api.get('/courses'),
        api.get('/reporting/learner/dashboard')
      ])
      setEnrollments(enrollmentsRes.data)
      setAllCourses(coursesRes.data)
      setStats(statsRes.data)
    } catch (error) {
      console.error('Failed to fetch data', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen page-bg flex">
        <LearnerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <div className="flex-1 md:ml-64 p-8">
          <div className="flex flex-col items-center justify-center py-20">
            <div className="relative">
              <div className="w-14 h-14 border-[3px] border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            </div>
            <p className="mt-6 text-gray-500 font-medium text-sm animate-pulse">Loading your dashboard...</p>
          </div>
        </div>
      </div>
    )
  }

  // Filter courses based on search
  const filteredEnrollments = enrollments.filter(e =>
    e.course.title.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const enrolledCourseIds = enrollments.map(e => e.course.id)
  const filteredAvailableCourses = allCourses
    .filter(c => !enrolledCourseIds.includes(c.id))
    .filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))

  return (
    <div className="min-h-screen page-bg flex">
      <LearnerSidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      
      {/* Main Content */}
      <div className="flex-1 md:ml-64 min-h-screen">
        {/* Header */}
        <header className="premium-header px-4 md:px-8 py-5 sticky top-0 z-30">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(true)}
                className="md:hidden p-2 text-gray-500 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all duration-200"
              >
                <Menu size={22} />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">My Learning</h1>
                <p className="text-sm text-gray-500 mt-0.5 hidden sm:block">Welcome back! Continue where you left off</p>
              </div>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <div className="p-4 md:p-8">
          {/* Stats & Search Section */}
          <div className="flex flex-col md:flex-row gap-6 mb-8 stagger-children">

        {/* Profile / Stats Panel */}
        {stats && (
          <Card className="md:w-1/3 gradient-bg text-white border-none shadow-xl shadow-indigo-500/20 hover:shadow-2xl hover:shadow-indigo-500/30 transition-all duration-500 overflow-hidden relative group animate-fade-in-up">
            {/* Decorative orbs */}
            <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/[0.06] rounded-full blur-2xl"></div>
            <div className="absolute -bottom-20 -left-20 w-40 h-40 bg-purple-400/10 rounded-full blur-2xl"></div>
            
            <div className="p-7 relative z-10">
              <div className="flex items-center space-x-4 mb-7">
                <div className="w-20 h-20 bg-white/[0.12] backdrop-blur-sm rounded-2xl flex items-center justify-center text-3xl font-bold border border-white/20 shadow-xl">
                  {stats.badge.charAt(0)}
                </div>
                <div>
                  <p className="text-[10px] uppercase tracking-widest text-indigo-200 font-bold mb-1">Current Rank</p>
                  <p className="text-3xl font-black tracking-tight">{stats.badge}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-5">
                <div className="bg-white/[0.08] backdrop-blur-sm rounded-xl p-4 border border-white/[0.08] hover:bg-white/[0.12] transition-all duration-300">
                  <p className="text-indigo-200 text-[10px] uppercase tracking-widest font-bold mb-1.5">Points</p>
                  <p className="text-3xl font-black">{stats.totalPoints}</p>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-sm rounded-xl p-4 border border-white/[0.08] hover:bg-white/[0.12] transition-all duration-300">
                  <p className="text-indigo-200 text-[10px] uppercase tracking-widest font-bold mb-1.5">Enrolled</p>
                  <p className="text-3xl font-black">{stats.totalEnrollments}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] text-indigo-200 font-semibold uppercase tracking-wider mb-0.5">Next Level</p>
                  <p className="text-sm font-bold text-white">{
                    stats.totalPoints < 20 ? 'Explorer (20)' :
                      stats.totalPoints < 40 ? 'Achiever (40)' :
                        stats.totalPoints < 60 ? 'Specialist (60)' :
                          stats.totalPoints < 80 ? 'Expert (80)' :
                            stats.totalPoints < 100 ? 'Master (100)' :
                              stats.totalPoints < 120 ? 'Legend (120)' : 'Max Level!'
                  }</p>
                </div>
                <div className="w-10 h-10 rounded-xl bg-yellow-400/20 flex items-center justify-center">
                  <Trophy size={22} className="text-yellow-300" />
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* Search & Welcome */}
        <div className="md:w-2/3 flex flex-col justify-between animate-fade-in-up" style={{animationDelay: '100ms'}}>
          <div className="bg-white p-7 rounded-2xl shadow-sm border border-gray-100 h-full relative overflow-hidden group hover:shadow-md transition-all duration-300">
            {/* Decorative dots */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-50 to-purple-50 rounded-full -mr-16 -mt-16 opacity-60"></div>
            
            <div className="relative z-10">
              <div className="flex items-center space-x-3 mb-5">
                <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-md">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <h2 className="text-xl font-bold text-gray-900">Welcome back!</h2>
              </div>
              
              <p className="text-gray-500 mb-5 text-sm">Ready to continue your learning adventure? Search for your next course below.</p>
              
              <div className="max-w-md">
                <label className="text-xs font-semibold text-gray-600 mb-2 block uppercase tracking-wider">Find a course</label>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search courses by name..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full pl-11 pr-4 py-3.5 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-100 focus:border-indigo-400 focus:bg-white transition-all duration-200 text-sm font-medium text-gray-800 placeholder-gray-400"
                  />
                  <div className="absolute left-3.5 top-1/2 transform -translate-y-1/2">
                    <svg className="w-4.5 h-4.5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                    </svg>
                  </div>
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600 transition-colors p-0.5"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                      </svg>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex space-x-1 mb-8 bg-gray-100/80 p-1 rounded-xl inline-flex border border-gray-200/50">
        <button
          onClick={() => setActiveTab('my-courses')}
          className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center space-x-2 ${
            activeTab === 'my-courses'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
          }`}
        >
          <Book size={16} />
          <span>My Courses</span>
        </button>
        <button
          onClick={() => setActiveTab('explore')}
          className={`px-5 py-2.5 text-sm font-semibold rounded-lg transition-all duration-200 flex items-center space-x-2 ${
            activeTab === 'explore'
              ? 'bg-white text-gray-900 shadow-sm'
              : 'text-gray-500 hover:text-gray-700 hover:bg-white/50'
          }`}
        >
          <Target size={16} />
          <span>Explore Courses</span>
        </button>
      </div>

      {/* My Courses Tab */}
      {activeTab === 'my-courses' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {filteredEnrollments.length > 0 ? (
            filteredEnrollments.map(enrollment => (
              <div key={enrollment.id} className="animate-fade-in-up">
                <CourseCard
                  course={enrollment.course}
                  enrollment={enrollment}
                />
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-gray-200 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-5 bg-indigo-50 rounded-2xl flex items-center justify-center">
                <Book className="h-8 w-8 text-indigo-400" />
              </div>
              <p className="text-gray-800 text-lg font-semibold mb-1.5">
                {searchQuery ? 'No courses found matching your search.' : "You haven't enrolled in any courses yet."}
              </p>
              <p className="text-gray-500 text-sm mb-6">Start your learning journey today!</p>
              {!searchQuery && (
                <Button className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 text-white font-medium px-6 py-2.5 rounded-xl shadow-md hover:shadow-lg transition-all duration-300" onClick={() => setActiveTab('explore')}>
                  Explore Library
                </Button>
              )}
            </div>
          )}
        </div>
      )}

      {/* Explore Courses Tab */}
      {activeTab === 'explore' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {filteredAvailableCourses.length > 0 ? (
            filteredAvailableCourses.map(course => (
              <div key={course.id} className="animate-fade-in-up">
                <CourseCard course={course} />
              </div>
            ))
          ) : (
            <div className="col-span-full py-16 text-center bg-white rounded-2xl border border-gray-200 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-5 bg-gray-100 rounded-2xl flex items-center justify-center">
                <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                </svg>
              </div>
              <p className="text-gray-800 text-lg font-semibold mb-1.5">
                {searchQuery ? 'No courses found matching your search.' : 'No more courses available to join.'}
              </p>
              <p className="text-gray-500 text-sm">Try adjusting your search or check back later for new courses.</p>
            </div>
          )}
        </div>
      )}
      {/* End Explore Courses Tab */}
        </div>
        {/* End Content Area */}
      </div>
      {/* End Main Content */}
    </div>
  )
}
// Import CourseCard locally if not imported
import CourseCard from '../components/CourseCard'

export default LearnerDashboard
