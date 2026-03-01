"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import type { Course } from "@/lib/types"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import {
  LayoutGrid,
  List,
  Search,
  Users,
  BookOpen,
  Star,
  MoreVertical,
  Eye,
  Pencil,
  Archive,
  Globe,
  Lock,
  Send,
  Plus,
  TrendingUp,
  Sparkles,
  ArrowUpRight,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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

export function CoursesDashboard({ onNavigate }: Props) {
  const { user, courses, setCourses } = useAuth()
  const [view, setView] = useState<"kanban" | "list">("kanban")
  const [search, setSearch] = useState("")

  const myCourses =
    user?.role === "admin"
      ? courses
      : courses.filter((c) => c.instructorId === user?.id)

  const filtered = myCourses.filter(
    (c) =>
      c.title.toLowerCase().includes(search.toLowerCase()) ||
      c.category.toLowerCase().includes(search.toLowerCase())
  )

  const togglePublish = (course: Course) => {
    const newStatus = course.status === "published" ? "draft" : "published"
    setCourses((prev) =>
      prev.map((c) => (c.id === course.id ? { ...c, status: newStatus } : c))
    )
    toast.success(`Course ${newStatus === "published" ? "published" : "unpublished"}`)
  }

  const archiveCourse = (course: Course) => {
    setCourses((prev) =>
      prev.map((c) => (c.id === course.id ? { ...c, status: "archived" } : c))
    )
    toast.success("Course archived")
  }

  const totalLearners = myCourses.reduce((sum, c) => sum + c.enrollments.length, 0)
  const avgRating = (myCourses.filter((c) => c.averageRating > 0).reduce((sum, c) => sum + c.averageRating, 0) / Math.max(myCourses.filter((c) => c.averageRating > 0).length, 1)).toFixed(1)

  const statCards = [
    { label: "Total Courses", value: myCourses.length, icon: BookOpen, color: "primary", gradient: "from-primary/15 to-primary/5" },
    { label: "Published", value: myCourses.filter((c) => c.status === "published").length, icon: Globe, color: "emerald-500", gradient: "from-emerald-500/15 to-emerald-500/5" },
    { label: "Total Learners", value: totalLearners, icon: Users, color: "blue-500", gradient: "from-blue-500/15 to-blue-500/5" },
    { label: "Avg Rating", value: avgRating, icon: Star, color: "amber-500", gradient: "from-amber-500/15 to-amber-500/5" },
  ]

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Header */}
      <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between animate-fade-in">
        <div>
          <h1 className="text-2xl lg:text-3xl font-bold text-foreground tracking-tight">Courses</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage and organize your courses</p>
        </div>
        <Button
          onClick={() => onNavigate("course-editor")}
          className="rounded-xl bg-primary text-primary-foreground h-11 px-5 gap-2 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all"
        >
          <Plus className="h-4 w-4" />
          Create Course
        </Button>
      </div>

      {/* Stats */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4 animate-fade-in" style={{ animationDelay: "50ms" }}>
        {statCards.map((stat, index) => (
          <Card
            key={stat.label}
            className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300 animate-fade-in"
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <CardContent className="flex items-center gap-3 p-5 relative">
              <div className={cn("absolute top-0 right-0 w-20 h-20 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500",
                `bg-${stat.color}/5`
              )} />
              <div className={cn("flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br shrink-0", stat.gradient)}>
                <stat.icon className={cn("h-5 w-5", `text-${stat.color}`)} />
              </div>
              <div>
                <p className="text-3xl font-bold text-card-foreground">{stat.value}</p>
                <p className="text-xs text-muted-foreground font-medium">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Search & View Toggle */}
      <div className="mb-6 flex items-center gap-3 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search courses..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10 h-11 rounded-xl border-border/60 bg-card/80 backdrop-blur-sm focus:ring-2 focus:ring-primary/20 transition-all"
          />
        </div>
        <div className="flex items-center rounded-xl bg-muted/50 p-1 border border-border/40">
          <button
            type="button"
            onClick={() => setView("kanban")}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200",
              view === "kanban"
                ? "bg-card text-foreground shadow-sm premium-shadow"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <LayoutGrid className="h-4 w-4" />
            <span className="hidden sm:inline">Board</span>
          </button>
          <button
            type="button"
            onClick={() => setView("list")}
            className={cn(
              "flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-all duration-200",
              view === "list"
                ? "bg-card text-foreground shadow-sm premium-shadow"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <List className="h-4 w-4" />
            <span className="hidden sm:inline">List</span>
          </button>
        </div>
      </div>

      <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
        {view === "kanban" ? (
          <KanbanView courses={filtered} onNavigate={onNavigate} onTogglePublish={togglePublish} onArchive={archiveCourse} />
        ) : (
          <ListView courses={filtered} onNavigate={onNavigate} onTogglePublish={togglePublish} onArchive={archiveCourse} />
        )}
      </div>
    </div>
  )
}

function KanbanView({
  courses,
  onNavigate,
  onTogglePublish,
  onArchive,
}: {
  courses: Course[]
  onNavigate: (page: "course-editor" | "course-detail", data?: Record<string, string>) => void
  onTogglePublish: (c: Course) => void
  onArchive: (c: Course) => void
}) {
  const columns = [
    { status: "draft" as const, label: "Draft", color: "bg-amber-500", dotColor: "bg-amber-400", borderColor: "border-amber-500/20" },
    { status: "published" as const, label: "Published", color: "bg-emerald-500", dotColor: "bg-emerald-400", borderColor: "border-emerald-500/20" },
    { status: "archived" as const, label: "Archived", color: "bg-slate-400", dotColor: "bg-slate-400", borderColor: "border-slate-400/20" },
  ]

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {columns.map((col) => {
        const items = courses.filter((c) => c.status === col.status)
        return (
          <div key={col.status} className="flex flex-col">
            <div className={cn("mb-4 flex items-center gap-2 rounded-xl px-4 py-2.5 border", col.borderColor, "bg-card/50")}>
              <div className={cn("h-2.5 w-2.5 rounded-full", col.dotColor)} />
              <span className="text-sm font-bold text-foreground">{col.label}</span>
              <Badge variant="secondary" className="ml-auto rounded-lg text-xs">{items.length}</Badge>
            </div>
            <div className="flex flex-col gap-3">
              {items.map((course, index) => (
                <CourseCard
                  key={course.id}
                  course={course}
                  onNavigate={onNavigate}
                  onTogglePublish={onTogglePublish}
                  onArchive={onArchive}
                  index={index}
                />
              ))}
              {items.length === 0 && (
                <div className="flex items-center justify-center rounded-xl border-2 border-dashed border-border/40 p-10 text-sm text-muted-foreground/60">
                  No courses
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

function CourseCard({
  course,
  onNavigate,
  onTogglePublish,
  onArchive,
  index = 0,
}: {
  course: Course
  onNavigate: (page: "course-editor" | "course-detail", data?: Record<string, string>) => void
  onTogglePublish: (c: Course) => void
  onArchive: (c: Course) => void
  index?: number
}) {
  const visIcon = course.visibility === "public" ? Globe : course.visibility === "private" ? Lock : Send

  return (
    <Card
      className="group rounded-xl border-border/40 hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 premium-border animate-fade-in"
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <CardHeader className="p-4 pb-2">
        <div className="flex items-start justify-between">
          <div className="flex-1 min-w-0">
            <CardTitle className="text-sm font-bold leading-tight text-card-foreground line-clamp-2 group-hover:text-primary transition-colors">
              {course.title}
            </CardTitle>
            <div className="mt-2 flex items-center gap-2">
              <Badge variant="outline" className="text-[10px] rounded-lg px-2 py-0.5">{course.category}</Badge>
              {React.createElement(visIcon, { className: "h-3 w-3 text-muted-foreground" })}
            </div>
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" className="h-7 w-7 shrink-0 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                <MoreVertical className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="rounded-xl p-1.5 shadow-xl">
              <DropdownMenuItem className="rounded-lg py-2 cursor-pointer" onClick={() => onNavigate("course-editor", { editCourseId: course.id })}>
                <Pencil className="mr-2 h-3.5 w-3.5" /> Edit
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg py-2 cursor-pointer" onClick={() => onTogglePublish(course)}>
                <Eye className="mr-2 h-3.5 w-3.5" /> {course.status === "published" ? "Unpublish" : "Publish"}
              </DropdownMenuItem>
              <DropdownMenuItem className="rounded-lg py-2 cursor-pointer" onClick={() => onArchive(course)}>
                <Archive className="mr-2 h-3.5 w-3.5" /> Archive
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </CardHeader>
      <CardContent className="p-4 pt-2">
        <div className="flex items-center gap-4 text-xs text-muted-foreground">
          <span className="flex items-center gap-1.5">
            <BookOpen className="h-3 w-3" /> {course.lessons.length} lessons
          </span>
          <span className="flex items-center gap-1.5">
            <Users className="h-3 w-3" /> {course.enrollments.length}
          </span>
          {course.averageRating > 0 && (
            <span className="flex items-center gap-1">
              <Star className="h-3 w-3 fill-amber-400 text-amber-400" /> {course.averageRating}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  )
}

function ListView({
  courses,
  onNavigate,
  onTogglePublish,
  onArchive,
}: {
  courses: Course[]
  onNavigate: (page: "course-editor", data?: Record<string, string>) => void
  onTogglePublish: (c: Course) => void
  onArchive: (c: Course) => void
}) {
  return (
    <Card className="rounded-xl border-border/40 premium-border overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border/40 bg-muted/30">
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Course</th>
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Status</th>
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Lessons</th>
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Learners</th>
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Rating</th>
              <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Actions</th>
            </tr>
          </thead>
          <tbody>
            {courses.map((course, index) => (
              <tr
                key={course.id}
                className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors group animate-fade-in"
                style={{ animationDelay: `${index * 40}ms` }}
              >
                <td className="px-5 py-3.5">
                  <div>
                    <p className="text-sm font-semibold text-card-foreground group-hover:text-primary transition-colors">{course.title}</p>
                    <p className="text-xs text-muted-foreground">{course.category} · {course.instructorName}</p>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <Badge
                    className={cn(
                      "rounded-lg text-xs font-medium",
                      course.status === "published"
                        ? "bg-emerald-500/10 text-emerald-600 border-emerald-500/20"
                        : course.status === "draft"
                          ? "bg-amber-500/10 text-amber-600 border-amber-500/20"
                          : "bg-slate-500/10 text-slate-500 border-slate-500/20"
                    )}
                  >
                    {course.status}
                  </Badge>
                </td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground font-medium">{course.lessons.length}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground font-medium">{course.enrollments.length}</td>
                <td className="px-5 py-3.5 text-sm text-muted-foreground">
                  {course.averageRating > 0 ? (
                    <span className="flex items-center gap-1">
                      <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                      <span className="font-medium">{course.averageRating}</span>
                    </span>
                  ) : (
                    <span className="text-muted-foreground/50">N/A</span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg" onClick={() => onNavigate("course-editor", { editCourseId: course.id })}>
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg" onClick={() => onTogglePublish(course)}>
                      <Eye className="h-3.5 w-3.5" />
                    </Button>
                    <Button size="sm" variant="ghost" className="h-8 w-8 p-0 rounded-lg" onClick={() => onArchive(course)}>
                      <Archive className="h-3.5 w-3.5" />
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  )
}

import React from "react"
