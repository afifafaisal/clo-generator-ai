"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"

import { LayoutDashboard, Upload, BookOpen, Sparkles, History, Settings, LogOut, Menu, X, Brain } from "lucide-react"
import { cn } from "@/lib/utils"

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { name: 'Upload & Process', href: '/dashboard/upload', icon: Upload },
  { name: 'Generated CLOs', href: '/dashboard/clo', icon: BookOpen },
  { name: 'Extracted Skills', href: '/dashboard/skills', icon: Sparkles },
  { name: 'History', href: '/dashboard/history', icon: History },
]

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()
  const router = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="min-h-screen bg-[#0b1220] flex flex-col md:flex-row text-slate-100 font-sans selection:bg-blue-500/30">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b border-white/5 bg-[#0b1220]/80 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <Brain className="w-6 h-6 text-blue-500" />
          <span className="font-bold">SkillGen AI</span>
        </div>
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="p-2">
          {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={cn(
        "fixed md:sticky top-0 left-0 z-40 w-64 h-screen bg-[#0b1220] border-r border-white/5 flex flex-col transition-transform duration-300 ease-in-out md:translate-x-0",
        sidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="p-6 hidden md:flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-blue-600 flex items-center justify-center">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-cyan-300">
            SkillGen AI
          </span>
        </div>

        <div className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          <div className="px-3 mb-2 text-xs font-semibold text-slate-500 uppercase tracking-wider">
            Menu
          </div>
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setSidebarOpen(false)}
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all group relative",
                  isActive 
                    ? "text-white bg-blue-600/10" 
                    : "text-slate-400 hover:text-slate-200 hover:bg-white/5"
                )}
              >
                {isActive && (
                  <div 
                    className="absolute inset-0 bg-blue-600/10 rounded-lg border border-blue-500/20" 
                  />
                )}
                <item.icon className={cn("w-5 h-5 relative z-10", isActive ? "text-blue-400" : "text-slate-400 group-hover:text-slate-300")} />
                <span className="relative z-10">{item.name}</span>
              </Link>
            )
          })}
        </div>

        <div className="p-4 border-t border-white/5">
          <button 
            onClick={() => router.push('/login')}
            className="flex items-center gap-3 px-3 py-2.5 w-full rounded-lg text-sm font-medium text-slate-400 hover:text-slate-200 hover:bg-white/5 transition-all"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-h-screen relative overflow-hidden">
        {/* Topbar */}
        <header className="h-16 border-b border-white/5 bg-[#0b1220]/50 backdrop-blur-xl hidden md:flex items-center justify-between px-8 sticky top-0 z-30">
          <div className="text-sm text-slate-400">
            {pathname.split('/').filter(Boolean).map((segment, index) => (
              <span key={segment} className="capitalize">
                {index > 0 && " / "}
                {segment}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-4">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-purple-600 flex items-center justify-center border border-white/10">
              <span className="text-xs font-bold text-white">JD</span>
            </div>
          </div>
        </header>

        <div className="flex-1 p-4 md:p-8 overflow-y-auto relative z-10">
          {children}
        </div>
      </main>

      {/* Overlay for mobile sidebar */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 md:hidden backdrop-blur-sm"
          onClick={() => setSidebarOpen(false)}
        />
      )}
    </div>
  )
}
