"use client"

import React from "react"

import { useState } from "react"
import { useAuth } from "@/lib/auth-context"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { toast } from "sonner"
import { BookOpen, GraduationCap, Shield, Sparkles, ArrowRight, User } from "lucide-react"

export function LoginForm() {
  const { login } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    const success = login(email, password)
    if (success) {
      toast.success("Welcome back to LearnSphere!")
    } else {
      toast.error("Invalid credentials. Try one of the demo accounts.")
    }
  }

  const quickLogin = (email: string) => {
    setEmail(email)
    login(email, "demo")
    toast.success("Welcome back to LearnSphere!")
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-background via-background to-muted/30 p-4 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/5 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      <div className="absolute top-1/3 right-1/4 w-[200px] h-[200px] bg-amber-500/5 rounded-full blur-2xl" />

      <div className="flex w-full max-w-5xl flex-col items-center gap-10 lg:flex-row lg:gap-20 relative z-10">
        {/* Left Side - Branding */}
        <div className="flex flex-1 flex-col items-center text-center lg:items-start lg:text-left animate-fade-in">
          <div className="mb-8 flex items-center gap-3">
            <div className="relative flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] shadow-xl shadow-primary/25">
              <BookOpen className="h-7 w-7 text-white" />
              <div className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-emerald-400 border-2 border-background flex items-center justify-center">
                <Sparkles className="h-2 w-2 text-white" />
              </div>
            </div>
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">LearnSphere</h1>
              <p className="text-[11px] text-muted-foreground font-medium tracking-widest uppercase">Learning Platform</p>
            </div>
          </div>
          <p className="mb-10 max-w-md text-lg leading-relaxed text-muted-foreground">
            A modern eLearning platform where instructors create engaging courses and learners unlock their potential.
          </p>
          <div className="flex flex-col gap-3 w-full max-w-xs">
            <p className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1">Quick Demo Access</p>
            <button
              type="button"
              onClick={() => quickLogin("admin@learnsphere.com")}
              className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-3.5 text-left transition-all duration-200 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 premium-border"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-primary/5 text-sm font-bold text-primary">
                <Shield className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-card-foreground">Admin</p>
                <p className="text-xs text-muted-foreground">admin@learnsphere.com</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
            </button>
            <button
              type="button"
              onClick={() => quickLogin("instructor@learnsphere.com")}
              className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-3.5 text-left transition-all duration-200 hover:border-emerald-500/30 hover:shadow-lg hover:shadow-emerald-500/5 premium-border"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/15 to-emerald-500/5 text-sm font-bold text-emerald-500">
                <GraduationCap className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-card-foreground">Instructor</p>
                <p className="text-xs text-muted-foreground">instructor@learnsphere.com</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-emerald-500 group-hover:translate-x-0.5 transition-all" />
            </button>
            <button
              type="button"
              onClick={() => quickLogin("learner@learnsphere.com")}
              className="group flex items-center gap-3 rounded-xl border border-border/50 bg-card/80 backdrop-blur-sm p-3.5 text-left transition-all duration-200 hover:border-amber-500/30 hover:shadow-lg hover:shadow-amber-500/5 premium-border"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-500/15 to-amber-500/5 text-sm font-bold text-amber-500">
                <User className="h-4 w-4" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-card-foreground">Learner</p>
                <p className="text-xs text-muted-foreground">learner@learnsphere.com</p>
              </div>
              <ArrowRight className="h-4 w-4 text-muted-foreground/30 group-hover:text-amber-500 group-hover:translate-x-0.5 transition-all" />
            </button>
          </div>
        </div>
        {/* Right Side - Sign In Card */}
        <Card className="w-full max-w-sm rounded-2xl border-border/40 premium-shadow-lg premium-border animate-scale-in">
          <CardHeader className="pb-4">
            <CardTitle className="text-xl font-bold">Sign In</CardTitle>
            <CardDescription>Enter your credentials to access LearnSphere</CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <Label htmlFor="email" className="text-sm font-medium">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="h-11 rounded-xl border-border/60 focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div className="flex flex-col gap-2">
                <Label htmlFor="password" className="text-sm font-medium">Password</Label>
                <Input
                  id="password"
                  type="password"
                  placeholder="Enter any password for demo"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="h-11 rounded-xl border-border/60 focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <Button type="submit" className="w-full h-11 rounded-xl bg-gradient-to-r from-[hsl(var(--primary))] to-[hsl(280,65%,60%)] text-white shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 transition-all mt-1 font-semibold">
                Sign In
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
