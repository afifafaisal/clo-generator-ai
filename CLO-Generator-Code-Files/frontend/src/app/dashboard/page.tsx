"use client"


import { FileText, BookOpen, Sparkles, TrendingUp, ArrowRight, History } from "lucide-react"
import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/store/useAppStore"

export default function DashboardPage() {
  const { history, clos, skills } = useAppStore()

  const stats = [
    { name: "Total Documents", value: history.length.toString(), icon: FileText, color: "text-blue-400" },
    { name: "CLOs Generated", value: (clos.length + history.reduce((acc, curr) => acc + curr.clos.length, 0)).toString(), icon: BookOpen, color: "text-purple-400" },
    { name: "Skills Extracted", value: (skills.length + history.reduce((acc, curr) => acc + curr.skills.length, 0)).toString(), icon: Sparkles, color: "text-cyan-400" },
  ]

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Welcome back!</h1>
        <p className="text-slate-400">Here's an overview of your recent curriculum design activity.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat, i) => (
          <div
            key={stat.name}
            className="animate-in fade-in slide-in-from-bottom-4 duration-500"
            style={{ animationFillMode: "both", animationDelay: `${i * 100}ms` }}
          >
            <Card className="border-white/5 bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
              <CardContent className="p-6 flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-400 mb-1">{stat.name}</p>
                  <p className="text-3xl font-bold text-white">{stat.value}</p>
                </div>
                <div className={`w-12 h-12 rounded-xl bg-slate-800/50 flex items-center justify-center border border-white/5 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="animate-in fade-in slide-in-from-bottom-4 duration-500"
          style={{ animationFillMode: "both", animationDelay: "400ms" }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-400" />
                Quick Actions
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Link href="/dashboard/upload" passHref>
                <Button className="w-full justify-between h-14 bg-white/5 hover:bg-white/10 text-white border border-white/10 shadow-none">
                  <span className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                      <UploadIcon className="w-4 h-4 text-blue-400" />
                    </div>
                    Generate New CLOs & Skills
                  </span>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </Button>
              </Link>
            </CardContent>
          </Card>
        </div>

        <div
          className="animate-in fade-in slide-in-from-bottom-4 duration-500"
          style={{ animationFillMode: "both", animationDelay: "500ms" }}
        >
          <Card className="h-full">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <History className="w-5 h-5 text-purple-400" />
                Recent Activity
              </CardTitle>
            </CardHeader>
            <CardContent>
              {history.length > 0 ? (
                <div className="space-y-4">
                  {history.slice(0, 3).map((item, i) => (
                    <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-white/5 border border-white/5">
                      <div>
                        <p className="text-sm font-medium text-white">Generated Document</p>
                        <p className="text-xs text-slate-400">{new Date(item.date).toLocaleDateString()}</p>
                      </div>
                      <div className="text-xs text-slate-300">
                        {item.clos.length} CLOs • {item.skills.length} Skills
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-slate-500 flex flex-col items-center">
                  <History className="w-10 h-10 mb-2 opacity-20" />
                  <p className="text-sm">No recent activity found.</p>
                  <p className="text-xs mt-1">Generate your first curriculum to see history.</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

function UploadIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" x2="12" y1="3" y2="15" />
    </svg>
  )
}
