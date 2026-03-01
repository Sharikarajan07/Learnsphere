"use client"

import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  BookOpen,
  Clock,
  CheckCircle2,
  PlayCircle,
  TrendingUp,
  GraduationCap,
  ArrowRight,
  Flame,
  Target,
  Sparkles,
} from "lucide-react"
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

export function MyCourses({ onNavigate }: Props) {
  const { user, courses } = useAuth()

  const enrolledCourses = courses
    .filter((c) => c.enrollments.some((e) => e.userId === user?.id))
    .map((c) => {
      const enrollment = c.enrollments.find((e) => e.userId === user?.id)!
      return { course: c, enrollment }
    })

  const inProgress = enrolledCourses.filter((ec) => ec.enrollment.status === "active")
  const completed = enrolledCourses.filter((ec) => ec.enrollment.status === "completed")

  const totalLessonsCompleted = enrolledCourses.reduce((sum, ec) => sum + ec.enrollment.completedLessons.length, 0)
  const totalLessons = enrolledCourses.reduce((sum, ec) => sum + ec.course.lessons.length, 0)
  const overallProgress = totalLessons > 0 ? Math.round((totalLessonsCompleted / totalLessons) * 100) : 0

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 animate-fade-in">
        <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">My Courses</h1>
        <p className="text-sm text-muted-foreground mt-1">Track your learning progress and achievements</p>
      </div>

      {/* Stats Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4 animate-fade-in" style={{ animationDelay: "50ms" }}>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex items-center gap-3 p-5 relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 shrink-0">
              <BookOpen className="h-5 w-5 text-primary" />
            </div>
            <div>
              <p className="text-3xl font-bold text-card-foreground">{enrolledCourses.length}</p>
              <p className="text-xs text-muted-foreground font-medium">Enrolled</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex items-center gap-3 p-5 relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 shrink-0">
              <Flame className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-card-foreground">{inProgress.length}</p>
              <p className="text-xs text-muted-foreground font-medium">In Progress</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex items-center gap-3 p-5 relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 shrink-0">
              <GraduationCap className="h-5 w-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-card-foreground">{completed.length}</p>
              <p className="text-xs text-muted-foreground font-medium">Completed</p>
            </div>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex items-center gap-3 p-5 relative">
            <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/15 to-blue-500/5 shrink-0">
              <TrendingUp className="h-5 w-5 text-blue-500" />
            </div>
            <div>
              <p className="text-3xl font-bold text-card-foreground">{overallProgress}%</p>
              <p className="text-xs text-muted-foreground font-medium">Overall</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {inProgress.length > 0 && (
        <div className="mb-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Flame className="h-4 w-4 text-amber-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground">In Progress</h2>
            <Badge variant="secondary" className="ml-1 text-xs rounded-lg">{inProgress.length}</Badge>
          </div>
          <div className="flex flex-col gap-4">
            {inProgress.map(({ course, enrollment }, index) => {
              const totalDuration = course.lessons.reduce((s, l) => s + l.duration, 0)
              const nextLesson = course.lessons.find((l) => !enrollment.completedLessons.includes(l.id))
              return (
                <Card
                  key={course.id}
                  className="group rounded-xl border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 premium-border animate-fade-in"
                  style={{ animationDelay: `${index * 80}ms` }}
                >
                  <CardContent className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-primary/10 via-primary/5 to-transparent relative overflow-hidden">
                      <BookOpen className="h-8 w-8 text-primary/30" />
                      <div className="absolute inset-0 bg-gradient-to-t from-card/30 to-transparent" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className="text-sm font-bold text-card-foreground group-hover:text-primary transition-colors">{course.title}</h3>
                        <Badge variant="outline" className="shrink-0 text-[10px] px-2 py-0.5 rounded-lg">{course.category}</Badge>
                      </div>
                      <p className="text-xs text-muted-foreground mb-2">{course.instructorName}</p>
                      <div className="flex items-center gap-3">
                        <Progress value={enrollment.progress} className="h-2 flex-1 rounded-full" />
                        <span className="text-xs font-bold text-primary min-w-[38px] text-right">{enrollment.progress}%</span>
                      </div>
                      <div className="mt-2 flex items-center gap-4 text-xs text-muted-foreground">
                        <span className="flex items-center gap-1"><BookOpen className="h-3 w-3" />{enrollment.completedLessons.length}/{course.lessons.length} lessons</span>
                        <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {totalDuration}m total</span>
                        {nextLesson && (
                          <span className="flex items-center gap-1 text-primary/70">
                            <Target className="h-3 w-3" /> Next: {nextLesson.title.substring(0, 20)}...
                          </span>
                        )}
                      </div>
                    </div>
                    <Button
                      size="sm"
                      className="rounded-xl bg-primary text-primary-foreground shadow-sm hover:shadow-md transition-all h-9 gap-1.5"
                      onClick={() =>
                        nextLesson
                          ? onNavigate("lesson-player", { courseId: course.id, lessonId: nextLesson.id })
                          : onNavigate("course-detail", { courseId: course.id })
                      }
                    >
                      <PlayCircle className="h-3.5 w-3.5" />
                      {nextLesson ? "Continue" : "View"}
                    </Button>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {completed.length > 0 && (
        <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center gap-2 mb-4">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <CheckCircle2 className="h-4 w-4 text-emerald-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Completed</h2>
            <Badge variant="secondary" className="ml-1 text-xs rounded-lg bg-emerald-500/10 text-emerald-600">{completed.length}</Badge>
          </div>
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
            {completed.map(({ course, enrollment }, index) => (
              <Card
                key={course.id}
                className="group rounded-xl border-border/40 hover:border-emerald-500/30 transition-all duration-300 premium-border animate-fade-in"
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <CardContent className="flex items-center gap-4 p-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5">
                    <GraduationCap className="h-6 w-6 text-emerald-500" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-sm font-bold text-card-foreground truncate group-hover:text-emerald-600 transition-colors">{course.title}</h3>
                    <p className="text-xs text-muted-foreground">{course.instructorName}</p>
                  </div>
                  <Badge className="bg-emerald-500/10 text-emerald-600 border-emerald-500/20 rounded-lg text-xs">
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    Done
                  </Badge>
                  <Button size="sm" variant="ghost" className="rounded-lg text-xs gap-1" onClick={() => onNavigate("course-detail", { courseId: course.id })}>
                    Review
                    <ArrowRight className="h-3 w-3" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {enrolledCourses.length === 0 && (
        <div className="flex flex-col items-center justify-center py-24 text-center animate-fade-in">
          <div className="h-24 w-24 rounded-2xl bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center mb-6 animate-float">
            <Sparkles className="h-12 w-12 text-primary/30" />
          </div>
          <h3 className="text-xl font-bold text-foreground mb-2">No courses yet</h3>
          <p className="mb-6 text-sm text-muted-foreground max-w-sm">Browse our catalog and enroll in courses to start your learning journey</p>
          <Button onClick={() => onNavigate("learner-courses")} className="rounded-xl bg-primary text-primary-foreground h-11 px-6 gap-2 shadow-lg shadow-primary/20 hover:shadow-xl transition-all">
            <BookOpen className="h-4 w-4" />
            Browse Courses
          </Button>
        </div>
      )}
    </div>
  )
}
