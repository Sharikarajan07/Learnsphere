"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import {
  Search,
  Star,
  BookOpen,
  Users,
  Clock,
  Sparkles,
  TrendingUp,
  Target,
  Zap,
  ArrowRight,
  PlayCircle,
  GraduationCap,
  Trophy,
  Flame,
} from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

type Page =
  | "courses-dashboard"
  | "course-editor"
  | "reporting"
  | "learner-courses"
  | "my-courses"
  | "course-detail"
  | "lesson-player"
  | "quiz"
  | "profile"

interface Props {
  onNavigate: (page: Page, data?: Record<string, string>) => void
}

export function LearnerCourses({ onNavigate }: Props) {
  const { user, courses, setCourses } = useAuth()
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [activeTab, setActiveTab] = useState<"my-courses" | "explore">("my-courses")

  const publishedCourses = courses.filter((c) => c.status === "published" && c.visibility === "public")
  const categories = ["All", ...Array.from(new Set(publishedCourses.map((c) => c.category)))]

  const filtered = publishedCourses.filter((c) => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase()) || c.description.toLowerCase().includes(search.toLowerCase())
    const matchCategory = selectedCategory === "All" || c.category === selectedCategory
    return matchSearch && matchCategory
  })

  const isEnrolled = (courseId: string) => {
    return courses.some((c) => c.id === courseId && c.enrollments.some((e) => e.userId === user?.id))
  }

  const enrolledCourses = courses
    .filter((c) => c.enrollments.some((e) => e.userId === user?.id))
    .map((c) => {
      const enrollment = c.enrollments.find((e) => e.userId === user?.id)!
      return { course: c, enrollment }
    })

  const inProgressCourses = enrolledCourses.filter((ec) => ec.enrollment.status === "active")
  const completedCourses = enrolledCourses.filter((ec) => ec.enrollment.status === "completed")

  const enroll = (courseId: string) => {
    setCourses((prev) =>
      prev.map((c) =>
        c.id === courseId
          ? {
              ...c,
              enrollments: [
                ...c.enrollments,
                {
                  id: `e-${Date.now()}`,
                  userId: user!.id,
                  courseId,
                  status: "active" as const,
                  progress: 0,
                  completedLessons: [],
                  enrolledAt: new Date().toISOString(),
                },
              ],
            }
          : c
      )
    )
    toast.success("Successfully enrolled! Start learning now.")
  }

  const getRank = (points: number) => {
    if (points >= 500) return { name: "Master", nextName: "Legend", nextPoints: 1000, icon: "🏆" }
    if (points >= 200) return { name: "Expert", nextName: "Master", nextPoints: 500, icon: "💎" }
    if (points >= 100) return { name: "Achiever", nextName: "Expert", nextPoints: 200, icon: "🌟" }
    if (points >= 40) return { name: "Achiever", nextName: "Expert", nextPoints: 100, icon: "⚡" }
    return { name: "Newbie", nextName: "Achiever", nextPoints: 40, icon: "🌱" }
  }

  const rank = user ? getRank(user.points) : null
  const progressToNext = rank && user ? Math.min((user.points / rank.nextPoints) * 100, 100) : 0

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Hero Welcome Section */}
      <div className="mb-8 animate-fade-in">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(252,87%,55%)] to-[hsl(280,65%,55%)] p-6 lg:p-8 text-white">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/3 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
          <div className="absolute top-8 right-12 animate-float">
            <div className="h-12 w-12 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center">
              <GraduationCap className="h-6 w-6 text-white/80" />
            </div>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="text-white/70 text-sm font-medium">Welcome back</span>
                <Sparkles className="h-4 w-4 text-amber-300" />
              </div>
              <h1 className="text-3xl lg:text-4xl font-bold tracking-tight mb-1">
                {user?.name?.split(" ")[0] || "Learner"}
              </h1>
              <p className="text-white/70 text-sm lg:text-base max-w-md">
                Continue your learning journey. You&apos;re making great progress!
              </p>
            </div>

            {/* Stats Row */}
            <div className="flex gap-3 lg:gap-4">
              <div className="flex flex-col items-center rounded-xl bg-white/10 backdrop-blur-sm px-4 py-3 min-w-[80px] border border-white/10">
                <span className="text-2xl font-bold">{enrolledCourses.length}</span>
                <span className="text-[11px] text-white/60 font-medium">Enrolled</span>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white/10 backdrop-blur-sm px-4 py-3 min-w-[80px] border border-white/10">
                <span className="text-2xl font-bold">{completedCourses.length}</span>
                <span className="text-[11px] text-white/60 font-medium">Completed</span>
              </div>
              <div className="flex flex-col items-center rounded-xl bg-white/10 backdrop-blur-sm px-4 py-3 min-w-[80px] border border-white/10">
                <span className="text-2xl font-bold flex items-center gap-1">
                  <Zap className="h-4 w-4 text-amber-300" />
                  {user?.points || 0}
                </span>
                <span className="text-[11px] text-white/60 font-medium">Points</span>
              </div>
            </div>
          </div>

          {/* Rank Progress Bar */}
          {rank && (
            <div className="relative z-10 mt-6 rounded-xl bg-white/10 backdrop-blur-sm p-4 border border-white/10">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{rank.icon}</span>
                  <span className="text-sm font-semibold">{rank.name}</span>
                </div>
                <div className="flex items-center gap-1.5 text-sm text-white/70">
                  <Target className="h-3.5 w-3.5" />
                  <span>Next: {rank.nextName} ({rank.nextPoints} pts)</span>
                </div>
              </div>
              <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 transition-all duration-1000 ease-out"
                  style={{ width: `${progressToNext}%` }}
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Quick Actions & Search */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses by name or topic..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 rounded-xl border-border/60 bg-card/80 backdrop-blur-sm focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        {/* Tabs */}
        <div className="flex items-center rounded-xl bg-muted/50 p-1 border border-border/40">
          <button
            type="button"
            onClick={() => setActiveTab("my-courses")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
              activeTab === "my-courses"
                ? "bg-card text-foreground shadow-sm premium-shadow"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <BookOpen className="h-4 w-4" />
            My Courses
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("explore")}
            className={cn(
              "flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-all duration-200",
              activeTab === "explore"
                ? "bg-card text-foreground shadow-sm premium-shadow"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <Search className="h-4 w-4" />
            Explore Courses
          </button>
        </div>
      </div>

      {activeTab === "my-courses" ? (
        /* MY COURSES TAB */
        <div className="space-y-8 animate-fade-in" style={{ animationDelay: "200ms" }}>
          {/* Continue Learning Section */}
          {inProgressCourses.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Flame className="h-4 w-4 text-primary" />
                </div>
                <h2 className="text-lg font-bold text-foreground">Continue Learning</h2>
                <Badge variant="secondary" className="ml-1 text-xs">{inProgressCourses.length}</Badge>
              </div>
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                {inProgressCourses.map(({ course, enrollment }, index) => {
                  const nextLesson = course.lessons.find((l) => !enrollment.completedLessons.includes(l.id))
                  const totalDuration = course.lessons.reduce((s, l) => s + l.duration, 0)
                  return (
                    <Card
                      key={course.id}
                      className="group overflow-hidden rounded-xl border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 premium-border animate-fade-in"
                      style={{ animationDelay: `${index * 80}ms` }}
                    >
                      <CardContent className="p-0">
                        <div className="flex items-stretch">
                          {/* Course Thumbnail / Gradient */}
                          <div className="hidden sm:flex w-32 shrink-0 items-center justify-center bg-gradient-to-br from-primary/10 via-primary/5 to-transparent relative overflow-hidden">
                            <BookOpen className="h-10 w-10 text-primary/30" />
                            <div className="absolute inset-0 bg-gradient-to-t from-card/50 to-transparent" />
                          </div>
                          <div className="flex-1 p-4">
                            <div className="flex items-start justify-between gap-2 mb-3">
                              <div>
                                <h3 className="font-semibold text-card-foreground leading-tight line-clamp-1 group-hover:text-primary transition-colors">{course.title}</h3>
                                <p className="text-xs text-muted-foreground mt-0.5">{course.instructorName}</p>
                              </div>
                              <Badge variant="outline" className="shrink-0 text-[10px] px-2 py-0.5 rounded-lg">{course.category}</Badge>
                            </div>

                            <div className="flex items-center gap-2 mb-3">
                              <Progress value={enrollment.progress} className="h-2 flex-1 rounded-full" />
                              <span className="text-xs font-bold text-primary min-w-[38px] text-right">{enrollment.progress}%</span>
                            </div>

                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                                <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{enrollment.completedLessons.length}/{course.lessons.length}</span>
                                <span className="flex items-center gap-1"><Clock className="h-3 w-3" />{totalDuration}m</span>
                              </div>
                              <Button
                                size="sm"
                                className="h-8 rounded-lg bg-primary text-primary-foreground shadow-sm hover:shadow-md transition-all text-xs gap-1.5"
                                onClick={() =>
                                  nextLesson
                                    ? onNavigate("lesson-player", { courseId: course.id, lessonId: nextLesson.id })
                                    : onNavigate("course-detail", { courseId: course.id })
                                }
                              >
                                <PlayCircle className="h-3.5 w-3.5" />
                                Continue
                              </Button>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )
                })}
              </div>
            </div>
          )}

          {/* Completed Section */}
          {completedCourses.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
                  <Trophy className="h-4 w-4 text-emerald-500" />
                </div>
                <h2 className="text-lg font-bold text-foreground">Completed</h2>
                <Badge variant="secondary" className="ml-1 text-xs bg-emerald-500/10 text-emerald-600">{completedCourses.length}</Badge>
              </div>
              <div className="grid grid-cols-1 gap-3 lg:grid-cols-3">
                {completedCourses.map(({ course }) => (
                  <Card key={course.id} className="group rounded-xl border-border/40 hover:border-emerald-500/30 transition-all duration-300 premium-border">
                    <CardContent className="flex items-center gap-3 p-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10">
                        <GraduationCap className="h-5 w-5 text-emerald-500" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-sm font-semibold text-card-foreground truncate">{course.title}</h3>
                        <p className="text-xs text-muted-foreground">{course.instructorName}</p>
                      </div>
                      <Button size="sm" variant="ghost" className="rounded-lg text-xs" onClick={() => onNavigate("course-detail", { courseId: course.id })}>
                        Review
                        <ArrowRight className="ml-1 h-3 w-3" />
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          )}

          {enrolledCourses.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-20 w-20 rounded-2xl bg-primary/5 flex items-center justify-center mb-6 animate-float">
                <BookOpen className="h-10 w-10 text-primary/30" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">Start Your Learning Journey</h3>
              <p className="text-sm text-muted-foreground mb-6 max-w-sm">Explore our catalog of courses and enroll to begin building new skills</p>
              <Button onClick={() => setActiveTab("explore")} className="rounded-xl bg-primary text-primary-foreground h-11 px-6 gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all">
                <Search className="h-4 w-4" />
                Explore Courses
              </Button>
            </div>
          )}
        </div>
      ) : (
        /* EXPLORE TAB */
        <div className="animate-fade-in" style={{ animationDelay: "200ms" }}>
          {/* Category Filter */}
          <div className="mb-6 flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200 border",
                  selectedCategory === cat
                    ? "bg-primary text-primary-foreground border-primary shadow-sm shadow-primary/20"
                    : "bg-card text-muted-foreground border-border/40 hover:border-primary/30 hover:text-foreground"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Course Grid */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((course, index) => {
              const enrolled = isEnrolled(course.id)
              const enrollment = course.enrollments.find((e) => e.userId === user?.id)
              const totalDuration = course.lessons.reduce((sum, l) => sum + l.duration, 0)

              return (
                <Card
                  key={course.id}
                  className="group overflow-hidden rounded-xl border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-xl hover:shadow-primary/5 premium-border animate-fade-in"
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  {/* Card Header Gradient */}
                  <div className="relative h-44 bg-gradient-to-br from-primary/8 via-primary/4 to-muted/20 overflow-hidden">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <BookOpen className="h-16 w-16 text-primary/10 group-hover:scale-110 transition-transform duration-500" />
                    </div>
                    {/* Decorative circle */}
                    <div className="absolute -top-8 -right-8 w-24 h-24 bg-primary/5 rounded-full group-hover:scale-150 transition-transform duration-700" />
                    <div className="absolute top-3 left-3">
                      <Badge className="bg-card/90 text-card-foreground backdrop-blur-md border border-white/20 rounded-lg text-xs px-2.5 py-1 font-medium shadow-sm">{course.category}</Badge>
                    </div>
                    {course.averageRating > 0 && (
                      <div className="absolute top-3 right-3 flex items-center gap-1 rounded-lg bg-card/90 px-2.5 py-1 backdrop-blur-md border border-white/20 shadow-sm">
                        <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                        <span className="text-xs font-semibold text-card-foreground">{course.averageRating}</span>
                      </div>
                    )}
                    {enrolled && (
                      <div className="absolute bottom-3 left-3 right-3">
                        <div className="flex items-center gap-2 rounded-lg bg-card/90 backdrop-blur-md px-3 py-2 border border-white/20">
                          <Progress value={enrollment?.progress || 0} className="h-1.5 flex-1" />
                          <span className="text-xs font-bold text-primary">{enrollment?.progress || 0}%</span>
                        </div>
                      </div>
                    )}
                  </div>

                  <CardContent className="flex flex-col gap-3 p-5">
                    <div>
                      <h3 className="text-base font-bold leading-tight text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
                      <p className="mt-1 text-xs text-muted-foreground font-medium">by {course.instructorName}</p>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">{course.description}</p>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground pt-1 border-t border-border/40">
                      <span className="flex items-center gap-1.5"><BookOpen className="h-3.5 w-3.5" /> {course.lessons.length} lessons</span>
                      <span className="flex items-center gap-1.5"><Clock className="h-3.5 w-3.5" /> {totalDuration}m</span>
                      <span className="flex items-center gap-1.5"><Users className="h-3.5 w-3.5" /> {course.enrollments.length}</span>
                    </div>
                    {enrolled ? (
                      <Button
                        className="w-full rounded-xl bg-primary text-primary-foreground h-10 shadow-sm hover:shadow-md transition-all gap-2"
                        onClick={() => onNavigate("course-detail", { courseId: course.id })}
                      >
                        <PlayCircle className="h-4 w-4" />
                        {enrollment?.status === "completed" ? "Review Course" : "Continue Learning"}
                      </Button>
                    ) : (
                      <Button
                        variant="outline"
                        className="w-full rounded-xl h-10 border-primary/20 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 gap-2"
                        onClick={() => enroll(course.id)}
                      >
                        <Zap className="h-4 w-4" />
                        Enroll Now
                      </Button>
                    )}
                  </CardContent>
                </Card>
              )
            })}
          </div>

          {filtered.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-20 w-20 rounded-2xl bg-muted/50 flex items-center justify-center mb-6">
                <Search className="h-10 w-10 text-muted-foreground/30" />
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">No courses found</h3>
              <p className="text-sm text-muted-foreground">Try adjusting your search or filters</p>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
