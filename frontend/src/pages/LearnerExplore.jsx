import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import LearnerSidebar from '../components/LearnerSidebar'
import CourseCard from '../components/CourseCard'
import { Search, Menu, BookOpen, Sparkles } from 'lucide-react'
import api from '../services/api'

const LearnerExplore = () => {
  const [courses, setCourses] = useState([])
  const [enrollments, setEnrollments] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navigate = useNavigate()

  useEffect(() => {
    fetchData()
  }, [])

  const fetchData = async () => {
    try {
      const [coursesRes, enrollmentsRes] = await Promise.all([
        api.get('/courses'),
        api.get('/enrollments/my')
      ])
      setCourses(coursesRes.data)
      setEnrollments(enrollmentsRes.data)
    } catch (error) {
      console.error('Failed to fetch data', error)
    } finally {
      setLoading(false)
    }
  }

  const enrolledCourseIds = enrollments.map(e => e.course.id)
  const availableCourses = courses
    .filter(c => !enrolledCourseIds.includes(c.id))
    .filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase()))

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
              <h1 className="text-2xl font-bold text-gray-900">Explore Courses</h1>
              <p className="text-sm text-gray-500 mt-0.5 hidden sm:block">Discover new courses to enhance your skills</p>
            </div>
          </div>
        </header>

        <div className="p-4 md:p-8">
          {/* Hero Search Section */}
          <div className="mb-8 bg-gradient-to-br from-indigo-600 via-purple-600 to-violet-700 rounded-2xl p-8 relative overflow-hidden animate-fade-in-up">
            <div className="absolute -top-20 -right-20 w-48 h-48 bg-white/[0.06] rounded-full blur-2xl"></div>
            <div className="absolute -bottom-16 -left-16 w-40 h-40 bg-purple-400/10 rounded-full blur-2xl"></div>
            <div className="relative z-10">
              <div className="flex items-center space-x-2 mb-2">
                <Sparkles size={18} className="text-indigo-200" />
                <p className="text-indigo-200 text-sm font-semibold uppercase tracking-wider">Discover</p>
              </div>
              <h2 className="text-2xl font-bold text-white mb-2">Find your next course</h2>
              <p className="text-indigo-200 text-sm mb-5 max-w-md">Browse our curated collection of courses and start learning something new today.</p>
              <div className="relative max-w-lg">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="Search courses by name..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 bg-white/95 backdrop-blur-sm border-0 rounded-xl focus:ring-2 focus:ring-white/30 transition-all text-sm font-medium text-gray-800 placeholder-gray-400 shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Results Info */}
          {!loading && (
            <div className="flex items-center justify-between mb-6 animate-fade-in">
              <p className="text-sm text-gray-500 font-medium">
                <span className="text-gray-900 font-semibold">{availableCourses.length}</span> courses available
                {searchQuery && <span> for "<span className="text-indigo-600">{searchQuery}</span>"</span>}
              </p>
            </div>
          )}

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20">
              <div className="w-14 h-14 border-[3px] border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
              <p className="mt-6 text-gray-500 font-medium text-sm animate-pulse">Loading courses...</p>
            </div>
          ) : availableCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
              {availableCourses.map(course => (
                <div key={course.id} className="animate-fade-in-up">
                  <CourseCard course={course} />
                </div>
              ))}
            </div>
          ) : (
            <div className="py-16 text-center bg-white rounded-2xl border border-gray-200 animate-fade-in-up">
              <div className="w-16 h-16 mx-auto mb-5 bg-gray-100 rounded-2xl flex items-center justify-center">
                <BookOpen className="h-8 w-8 text-gray-400" />
              </div>
              <p className="text-gray-800 text-lg font-semibold mb-1.5">
                {searchQuery ? 'No courses found matching your search.' : 'No more courses available to join.'}
              </p>
              <p className="text-gray-500 text-sm">Try adjusting your search or check back later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default LearnerExplore
