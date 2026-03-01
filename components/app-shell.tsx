"use client"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  BookOpen,
  LayoutDashboard,
  GraduationCap,
  BarChart3,
  LogOut,
  Menu,
  X,
  Trophy,
  Library,
  PlusCircle,
  Sparkles,
  Bell,
  Settings,
  ChevronRight,
  Zap,
  Search,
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

interface AppShellProps {
  currentPage: Page
  onNavigate: (page: Page, data?: Record<string, string>) => void
}

export function AppShell({ currentPage, onNavigate }: AppShellProps) {
  return null
}

export function Sidebar({
  currentPage,
  onNavigate,
  open,
  onClose,
}: {
  currentPage: Page
  onNavigate: (page: Page) => void
  open: boolean
  onClose: () => void
}) {
  const { user } = useAuth()
  const isAdmin = user?.role === "admin" || user?.role === "instructor"

  const adminNav = [
    { page: "courses-dashboard" as Page, label: "Dashboard", icon: LayoutDashboard },
    { page: "course-editor" as Page, label: "New Course", icon: PlusCircle },
    { page: "reporting" as Page, label: "Analytics", icon: BarChart3 },
  ]

  const learnerNav = [
    { page: "learner-courses" as Page, label: "Dashboard", icon: LayoutDashboard },
    { page: "my-courses" as Page, label: "My Courses", icon: GraduationCap },
    { page: "learner-courses" as Page, label: "Explore", icon: Library },
    { page: "reporting" as Page, label: "Analytics", icon: BarChart3 },
    { page: "profile" as Page, label: "Achievements", icon: Trophy },
  ]

  const nav = isAdmin ? adminNav : learnerNav

  const getRank = (points: number) => {
    if (points >= 500) return { name: "Master", color: "from-amber-400 to-amber-600" }
    if (points >= 200) return { name: "Expert", color: "from-purple-400 to-purple-600" }
    if (points >= 100) return { name: "Achiever", color: "from-blue-400 to-blue-600" }
    if (points >= 40) return { name: "Achiever", color: "from-emerald-400 to-emerald-600" }
    return { name: "Newbie", color: "from-slate-400 to-slate-500" }
  }

  const rank = user ? getRank(user.points) : null

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/40 backdrop-blur-sm lg:hidden transition-opacity duration-300"
          onClick={onClose}
          onKeyDown={(e) => e.key === "Escape" && onClose()}
          role="button"
          tabIndex={0}
          aria-label="Close sidebar"
        />
      )}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-[280px] flex-col transition-all duration-300 ease-out lg:static lg:translate-x-0",
          "bg-gradient-to-b from-[hsl(232,28%,14%)] to-[hsl(232,28%,10%)]",
          "border-r border-white/[0.06]",
          open ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        )}
      >
        {/* Brand Header */}
        <div className="flex h-[72px] items-center gap-3 px-6 border-b border-white/[0.06]">
          <div className="relative flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] shadow-lg shadow-[hsl(var(--primary))]/20">
            <BookOpen className="h-5 w-5 text-white" />
            <div className="absolute -top-0.5 -right-0.5 h-2.5 w-2.5 rounded-full bg-emerald-400 border-2 border-[hsl(232,28%,14%)]" />
          </div>
          <div>
            <span className="text-lg font-bold text-white tracking-tight">LearnSphere</span>
            <p className="text-[10px] text-white/40 font-medium tracking-widest uppercase">Learning Platform</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="ml-auto lg:hidden text-white/50 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* User Quick Card (Learner only) */}
        {user?.role === "learner" && rank && (
          <div className="mx-4 mt-4 rounded-xl bg-gradient-to-br from-white/[0.08] to-white/[0.03] p-3 border border-white/[0.06]">
            <div className="flex items-center gap-3">
              <div className="relative">
                <Avatar className="h-10 w-10 ring-2 ring-[hsl(var(--primary))]/40 ring-offset-2 ring-offset-[hsl(232,28%,12%)]">
                  <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] text-white text-sm font-bold">
                    {user.name?.split(" ").map((n) => n[0]).join("") || "?"}
                  </AvatarFallback>
                </Avatar>
                <div className="absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full bg-emerald-400 border-2 border-[hsl(232,28%,12%)]" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold text-white truncate">{user.name}</p>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <div className={cn("h-1.5 w-1.5 rounded-full bg-gradient-to-r", rank.color)} />
                  <span className="text-[11px] text-white/50 font-medium">{rank.name}</span>
                  <span className="text-[11px] text-white/30">·</span>
                  <span className="text-[11px] text-amber-400/80 font-semibold flex items-center gap-0.5">
                    <Zap className="h-2.5 w-2.5" />
                    {user.points} pts
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Navigation */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          <div className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.15em] text-white/30">
            {isAdmin ? "Management" : "Navigation"}
          </div>
          {nav.map((item, index) => {
            const isActive = currentPage === item.page
            return (
              <button
                key={`${item.page}-${index}`}
                type="button"
                onClick={() => {
                  onNavigate(item.page)
                  onClose()
                }}
                className={cn(
                  "group relative flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-200",
                  isActive
                    ? "bg-gradient-to-r from-[hsl(var(--primary))]/20 to-[hsl(var(--primary))]/5 text-white shadow-sm"
                    : "text-white/50 hover:bg-white/[0.05] hover:text-white/80"
                )}
              >
                {isActive && (
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-5 w-[3px] rounded-r-full bg-[hsl(var(--primary))] shadow-[0_0_8px_hsl(var(--primary)/0.5)]" />
                )}
                <div className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-200",
                  isActive
                    ? "bg-[hsl(var(--primary))]/20 text-[hsl(var(--primary))]"
                    : "text-white/40 group-hover:text-white/60"
                )}>
                  <item.icon className="h-[18px] w-[18px]" />
                </div>
                <span className="flex-1 text-left">{item.label}</span>
                {isActive && (
                  <ChevronRight className="h-3.5 w-3.5 text-[hsl(var(--primary))]/60" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom Section */}
        <div className="border-t border-white/[0.06] p-4">
          <div className="mb-3 rounded-xl bg-gradient-to-r from-[hsl(var(--primary))]/10 to-purple-500/10 p-3 border border-[hsl(var(--primary))]/10">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-[hsl(var(--primary))]" />
              <span className="text-xs font-semibold text-white/80">
                {isAdmin ? "Admin Access" : "Keep Learning!"}
              </span>
            </div>
            <p className="mt-1 text-[10px] text-white/40 leading-relaxed">
              {isAdmin ? "Full platform management" : "Complete courses to earn badges & rank up"}
            </p>
          </div>

          {(user?.role === "admin" || user?.role === "instructor") && (
            <div className="flex items-center gap-3">
              <Avatar className="h-9 w-9 ring-2 ring-white/10">
                <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] text-white text-xs font-bold">
                  {user?.name?.split(" ").map((n) => n[0]).join("") || "?"}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 min-w-0">
                <p className="truncate text-sm font-medium text-white/90">{user?.name}</p>
                <p className="truncate text-[11px] text-white/40 capitalize">{user?.role}</p>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

export function TopBar({
  onMenuClick,
  onNavigate,
}: {
  onMenuClick: () => void
  onNavigate: (page: Page) => void
}) {
  const { user, logout } = useAuth()

  return (
    <header className="flex h-16 items-center justify-between border-b border-border/60 bg-card/80 backdrop-blur-xl px-4 lg:px-6 sticky top-0 z-30">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="lg:hidden text-foreground/70 hover:text-foreground transition-colors p-1.5 rounded-lg hover:bg-muted/50"
          aria-label="Open menu"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
      <div className="flex-1" />
      <div className="flex items-center gap-2">
        <Button variant="ghost" size="icon" className="relative h-9 w-9 rounded-xl text-muted-foreground hover:text-foreground">
          <Bell className="h-[18px] w-[18px]" />
          <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-[hsl(var(--primary))] ring-2 ring-card" />
        </Button>

        {user?.role === "learner" && (
          <div className="hidden sm:flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 px-3 py-1.5 text-sm font-semibold text-amber-600">
            <Zap className="h-3.5 w-3.5 text-amber-500" />
            {user.points} pts
          </div>
        )}

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="relative h-9 w-9 rounded-xl p-0 hover:ring-2 hover:ring-primary/20 transition-all">
              <Avatar className="h-9 w-9">
                <AvatarFallback className="bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] text-white text-xs font-bold">
                  {user?.name?.split(" ").map((n) => n[0]).join("") || "?"}
                </AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-56 p-2 rounded-xl shadow-xl border border-border/50">
            <div className="px-2 py-2 mb-1">
              <p className="text-sm font-semibold text-foreground">{user?.name}</p>
              <p className="text-xs text-muted-foreground">{user?.email}</p>
            </div>
            <DropdownMenuSeparator />
            {user?.role === "learner" && (
              <DropdownMenuItem onClick={() => onNavigate("profile")} className="rounded-lg py-2 cursor-pointer">
                <Trophy className="mr-2 h-4 w-4 text-amber-500" />
                Achievements
              </DropdownMenuItem>
            )}
            <DropdownMenuItem className="rounded-lg py-2 cursor-pointer">
              <Settings className="mr-2 h-4 w-4" />
              Settings
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={logout} className="rounded-lg py-2 cursor-pointer text-destructive focus:text-destructive">
              <LogOut className="mr-2 h-4 w-4" />
              Sign Out
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  )
}
