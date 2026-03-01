"use client"

import React from "react"

import { useAuth } from "@/lib/auth-context"
import { DEMO_BADGES } from "@/lib/data"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Trophy,
  Star,
  BookOpen,
  Brain,
  Footprints,
  Award,
  Lock,
  Sparkles,
  TrendingUp,
  Target,
  Zap,
  GraduationCap,
  CheckCircle2,
} from "lucide-react"
import { cn } from "@/lib/utils"

const BADGE_ICONS: Record<string, React.ElementType> = {
  footprints: Footprints,
  brain: Brain,
  trophy: Trophy,
  "book-open": BookOpen,
  star: Star,
}

export function ProfilePage() {
  const { user, courses, quizAttempts } = useAuth()

  if (!user) return null

  const enrolledCourses = courses.filter((c) =>
    c.enrollments.some((e) => e.userId === user.id)
  )
  const completedCourses = enrolledCourses.filter((c) =>
    c.enrollments.some((e) => e.userId === user.id && e.status === "completed")
  )
  const myAttempts = quizAttempts.filter((a) => a.userId === user.id)
  const avgScore =
    myAttempts.length > 0
      ? Math.round(
          myAttempts.reduce((sum, a) => sum + a.score, 0) / myAttempts.length
        )
      : 0

  const allBadges = DEMO_BADGES
  const earnedBadgeIds = new Set(user.badges.map((b) => b.id))
  const earnedCount = allBadges.filter((b) => earnedBadgeIds.has(b.id)).length

  const getRank = (points: number) => {
    if (points >= 500) return { name: "Master", nextName: "Legend", nextPoints: 1000, icon: "🏆", color: "from-amber-400 to-amber-600" }
    if (points >= 200) return { name: "Expert", nextName: "Master", nextPoints: 500, icon: "💎", color: "from-purple-400 to-purple-600" }
    if (points >= 100) return { name: "Achiever", nextName: "Expert", nextPoints: 200, icon: "🌟", color: "from-blue-400 to-blue-600" }
    if (points >= 40) return { name: "Achiever", nextName: "Expert", nextPoints: 100, icon: "⚡", color: "from-emerald-400 to-emerald-600" }
    return { name: "Newbie", nextName: "Achiever", nextPoints: 40, icon: "🌱", color: "from-slate-400 to-slate-500" }
  }

  const rank = getRank(user.points)
  const progressToNext = Math.min((user.points / rank.nextPoints) * 100, 100)

  return (
    <div className="p-4 lg:p-8 max-w-7xl mx-auto">
      {/* Profile Hero Section */}
      <div className="mb-8 animate-fade-in">
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[hsl(var(--primary))] via-[hsl(252,87%,55%)] to-[hsl(280,65%,55%)] p-6 lg:p-8 text-white">
          {/* Decorative elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-1/4 w-48 h-48 bg-white/5 rounded-full translate-y-1/2" />
          <div className="absolute top-10 right-16 animate-float">
            <div className="h-14 w-14 rounded-xl bg-white/10 backdrop-blur-sm flex items-center justify-center text-2xl">
              {rank.icon}
            </div>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
            <Avatar className="h-20 w-20 ring-4 ring-white/20 ring-offset-2 ring-offset-transparent shadow-xl">
              <AvatarFallback className="bg-white/20 backdrop-blur-sm text-white text-2xl font-bold">
                {user.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <h1 className="text-2xl lg:text-3xl font-bold tracking-tight">{user.name}</h1>
              <p className="text-white/60 text-sm">{user.email}</p>
              <div className="mt-3 flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1.5 rounded-xl bg-white/10 backdrop-blur-sm px-3 py-1.5 text-sm font-semibold border border-white/10">
                  <Zap className="h-3.5 w-3.5 text-amber-300" />
                  {user.points} points
                </div>
                <div className="flex items-center gap-1.5 rounded-xl bg-white/10 backdrop-blur-sm px-3 py-1.5 text-sm font-semibold border border-white/10">
                  <span className="text-sm">{rank.icon}</span>
                  {rank.name}
                </div>
                <Badge className="rounded-xl bg-white/10 backdrop-blur-sm border-white/10 text-white capitalize text-sm px-3 py-1.5">
                  {user.role}
                </Badge>
              </div>
            </div>
          </div>

          {/* Rank Progress */}
          <div className="relative z-10 mt-6 rounded-xl bg-white/10 backdrop-blur-sm p-4 border border-white/10">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold">Rank Progress</span>
              <div className="flex items-center gap-1.5 text-sm text-white/70">
                <Target className="h-3.5 w-3.5" />
                <span>Next: {rank.nextName} ({rank.nextPoints} pts)</span>
              </div>
            </div>
            <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 to-amber-300 transition-all duration-1000 ease-out"
                style={{ width: `${progressToNext}%` }}
              />
            </div>
            <p className="mt-1.5 text-xs text-white/50">{user.points} / {rank.nextPoints} pts ({Math.round(progressToNext)}%)</p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-2 gap-4 lg:grid-cols-4 animate-fade-in" style={{ animationDelay: "50ms" }}>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex flex-col items-center p-5 text-center relative">
            <div className="absolute top-0 right-0 w-16 h-16 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 flex items-center justify-center mb-2">
              <Zap className="h-5 w-5 text-primary" />
            </div>
            <p className="text-3xl font-bold text-primary">{user.points}</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">Total Points</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex flex-col items-center p-5 text-center relative">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-blue-500/15 to-blue-500/5 flex items-center justify-center mb-2">
              <BookOpen className="h-5 w-5 text-blue-500" />
            </div>
            <p className="text-3xl font-bold text-card-foreground">{enrolledCourses.length}</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">Courses</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex flex-col items-center p-5 text-center relative">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 flex items-center justify-center mb-2">
              <GraduationCap className="h-5 w-5 text-emerald-500" />
            </div>
            <p className="text-3xl font-bold text-emerald-500">{completedCourses.length}</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">Completed</p>
          </CardContent>
        </Card>
        <Card className="rounded-xl border-border/40 premium-border overflow-hidden group hover:shadow-lg transition-all duration-300">
          <CardContent className="flex flex-col items-center p-5 text-center relative">
            <div className="absolute top-0 right-0 w-16 h-16 bg-amber-500/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 flex items-center justify-center mb-2">
              <TrendingUp className="h-5 w-5 text-amber-500" />
            </div>
            <p className="text-3xl font-bold text-amber-500">{avgScore}%</p>
            <p className="text-xs text-muted-foreground font-medium mt-0.5">Avg Quiz Score</p>
          </CardContent>
        </Card>
      </div>

      {/* Badges Section */}
      <div className="mb-8 animate-fade-in" style={{ animationDelay: "100ms" }}>
        <div className="flex items-center gap-2 mb-5">
          <div className="h-8 w-8 rounded-lg bg-amber-500/10 flex items-center justify-center">
            <Award className="h-4 w-4 text-amber-500" />
          </div>
          <h2 className="text-lg font-bold text-foreground">Badges</h2>
          <Badge variant="secondary" className="ml-1 text-xs rounded-lg">{earnedCount}/{allBadges.length}</Badge>
        </div>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {allBadges.map((badge, index) => {
            const earned = earnedBadgeIds.has(badge.id)
            const IconComponent = BADGE_ICONS[badge.icon] || Award
            return (
              <Card
                key={badge.id}
                className={cn(
                  "rounded-xl border-border/40 transition-all duration-300 premium-border animate-fade-in group",
                  earned
                    ? "hover:shadow-lg hover:shadow-amber-500/10 hover:border-amber-500/30"
                    : "opacity-60 hover:opacity-80"
                )}
                style={{ animationDelay: `${index * 60}ms` }}
              >
                <CardContent className="flex flex-col items-center gap-3 p-5 text-center">
                  <div
                    className={cn(
                      "flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300 relative",
                      earned
                        ? "bg-gradient-to-br from-amber-400/20 to-amber-500/10 group-hover:scale-110"
                        : "bg-muted/50"
                    )}
                  >
                    {earned ? (
                      <>
                        <IconComponent className="h-8 w-8 text-amber-500" />
                        <div className="absolute -top-1 -right-1">
                          <CheckCircle2 className="h-5 w-5 text-emerald-500 fill-emerald-50" />
                        </div>
                      </>
                    ) : (
                      <Lock className="h-7 w-7 text-muted-foreground/50" />
                    )}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-card-foreground mb-0.5">{badge.name}</p>
                    <p className="text-[11px] text-muted-foreground line-clamp-2 leading-relaxed">{badge.description}</p>
                  </div>
                  {earned && (
                    <Badge className="text-[10px] bg-amber-500/10 text-amber-600 border-amber-500/20 rounded-lg px-2.5">
                      <Sparkles className="h-2.5 w-2.5 mr-1" />
                      Earned
                    </Badge>
                  )}
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>

      {/* Quiz History */}
      {myAttempts.length > 0 && (
        <div className="animate-fade-in" style={{ animationDelay: "150ms" }}>
          <div className="flex items-center gap-2 mb-5">
            <div className="h-8 w-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
              <Brain className="h-4 w-4 text-blue-500" />
            </div>
            <h2 className="text-lg font-bold text-foreground">Quiz History</h2>
            <Badge variant="secondary" className="ml-1 text-xs rounded-lg">{myAttempts.length} attempts</Badge>
          </div>
          <Card className="rounded-xl border-border/40 premium-border overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border/40 bg-muted/30">
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Quiz</th>
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Score</th>
                    <th className="px-5 py-3.5 text-left text-xs font-bold uppercase tracking-wider text-muted-foreground">Date</th>
                  </tr>
                </thead>
                <tbody>
                  {myAttempts.map((attempt, index) => {
                    const c = courses.find((co) => co.id === attempt.courseId)
                    const q = c?.quizzes.find((qz) => qz.id === attempt.quizId)
                    const passed = attempt.score >= (q?.passingScore || 70)
                    return (
                      <tr
                        key={attempt.id}
                        className="border-b border-border/30 last:border-0 hover:bg-muted/20 transition-colors animate-fade-in"
                        style={{ animationDelay: `${index * 40}ms` }}
                      >
                        <td className="px-5 py-3.5">
                          <span className="text-sm font-medium text-card-foreground">{q?.title || "Unknown"}</span>
                        </td>
                        <td className="px-5 py-3.5">
                          <div className="flex items-center gap-2">
                            <div className={cn(
                              "flex items-center gap-1 rounded-lg px-2.5 py-1 text-sm font-bold",
                              passed
                                ? "bg-emerald-500/10 text-emerald-600"
                                : "bg-red-500/10 text-red-500"
                            )}>
                              {passed && <CheckCircle2 className="h-3.5 w-3.5" />}
                              {attempt.score}%
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3.5 text-sm text-muted-foreground">
                          {new Date(attempt.completedAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}
