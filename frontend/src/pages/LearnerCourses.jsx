import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LearnerSidebar from '../components/LearnerSidebar'
import CourseCard from '../components/CourseCard'
import { Book, Menu, BookOpen, Target, CheckCircle } from 'lucide-react'
import api from '../services/api'
import { Button } from '../components/ui'

const LearnerCourses = () => {
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchEnrollments()
  }, [])

  const fetchEnrollments = async () => {
    try {
      const response = await api.get('/enrollments/my')
      setEnrollments(response.data)
    } catch (error) {
      console.error('Failed to fetch enrollments', error)
    } finally {
      setLoading(false)
    }
  }

  const activeCourses = enrollments.filter(e => e.status === 'ACTIVE')
  const completedCourses = enrollments.filter(e => e.status === 'COMPLETED')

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
              <h1 className="text-2xl font-bold text-gray-900">My Courses</h1>
              <p className="text-sm text-gray-500 mt-0.5 hidden sm:block">Track your enrolled courses and progress</p>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8">
          {/* Quick Stats */}
          {!loading && enrollments.length > 0 && (
            <div className="grid grid-cols-3 gap-4 mb-8 stagger-children">
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm animate-fade-in-up">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                    <BookOpen size={20} className="text-blue-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{enrollments.length}</p>
                    <p className="text-xs text-gray-500 font-medium">Total Enrolled</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm animate-fade-in-up">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-amber-50 rounded-lg flex items-center justify-center">
                    <Target size={20} className="text-amber-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{activeCourses.length}</p>
                    <p className="text-xs text-gray-500 font-medium">In Progress</p>
                  </div>
                </div>
              </div>
              <div className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm animate-fade-in-up">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-emerald-50 rounded-lg flex items-center justify-center">
                    <CheckCircle size={20} className="text-emerald-500" />
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{completedCourses.length}</p>
                    <p className="text-xs text-gray-500 font-medium">Completed</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-14 h-14 border-[3px] border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="mt-6 text-gray-500 font-medium text-sm animate-pulse">Loading courses...</p>
            </div>
          ) : enrollments.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
              {enrollments.map(enrollment => (
                <div key={enrollment.id} className="animate-fade-in-up">
                  <CourseCard
                    course={enrollment.course}
                    enrollment={enrollment}
                  />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-white rounded-2xl border border-gray-200 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-5 bg-indigo-50 rounded-2xl flex items-center justify-center">
                <Book className="h-8 w-8 text-indigo-400" />
              </div>
              <p className="text-gray-800 text-lg font-semibold mb-1.5">You haven't enrolled in any courses yet.</p>
              <p className="text-gray-500 text-sm mb-6">Start exploring courses to begin your journey</p>
              <Button onClick={() => navigate('/learner/explore')} className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-medium px-6 py-2.5 rounded-xl shadow-md">
                Explore Courses
              </Button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LearnerCourses
