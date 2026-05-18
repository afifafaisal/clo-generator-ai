"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Download, Copy, CheckCircle2, ChevronDown, Sparkles, BookOpen } from "lucide-react"
import { useAppStore, CLO } from "@/store/useAppStore"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

export default function CLOPage() {
  const { clos } = useAppStore()
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text)
    setCopiedId(id)
    setTimeout(() => setCopiedId(null), 2000)
  }

  const handleExport = () => {
    const text = clos.map((c, i) => `${i + 1}. [${c.bloomLevel}] ${c.description}`).join('\n')
    const blob = new Blob([text], { type: "text/plain" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "CLO_Report.txt"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  if (clos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <BookOpen className="w-10 h-10 text-slate-500" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">No CLOs Generated Yet</h2>
        <p className="text-slate-400 max-w-md mb-6">
          Upload a course syllabus or paste your curriculum content to generate structured Course Learning Outcomes.
        </p>
        <Button onClick={() => window.location.href = '/dashboard/upload'} className="bg-blue-600 hover:bg-blue-700">
          Go to Upload
        </Button>
      </div>
    )
  }

  const bloomColors: Record<string, string> = {
    'Remember': 'bg-slate-500/20 text-slate-400 border-slate-500/30',
    'Understand': 'bg-green-500/20 text-green-400 border-green-500/30',
    'Apply': 'bg-blue-500/20 text-blue-400 border-blue-500/30',
    'Analyze': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    'Evaluate': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    'Create': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
            Generated CLOs
            <span className="px-3 py-1 text-xs font-medium bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/20">
              {clos.length} Total
            </span>
          </h1>
          <p className="text-slate-400">Review, edit, and export your Bloom's Taxonomy aligned outcomes.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" onClick={handleExport}>
            <Download className="w-4 h-4 mr-2" />
            Export TXT
          </Button>
        </div>
      </div>

      <div className="space-y-4">
        {clos.map((clo, index) => {
          const colorClass = bloomColors[clo.bloomLevel] || bloomColors['Apply']
          
          return (
            <motion.div
              key={clo.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="bg-white/[0.02] border-white/5 overflow-hidden group hover:border-white/10 transition-colors">
                <CardContent className="p-0">
                  <div 
                    className="flex items-start p-5 gap-4 cursor-pointer"
                    onClick={() => setExpandedId(expandedId === clo.id ? null : clo.id)}
                  >
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center font-bold text-slate-400 border border-white/5">
                      {index + 1}
                    </div>
                    
                    <div className="flex-1 space-y-2">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className={`px-3 py-1 text-xs font-semibold rounded-full border ${colorClass} uppercase tracking-wider`}>
                          {clo.bloomLevel}
                        </span>
                      </div>
                      
                      <p className="text-lg text-slate-200 font-medium leading-relaxed">
                        {clo.description}
                      </p>
                    </div>

                    <div className="flex flex-col items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button 
                        onClick={(e) => { e.stopPropagation(); handleCopy(`[${clo.bloomLevel}] ${clo.description}`, clo.id) }}
                        className="p-2 text-slate-400 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-lg transition-colors"
                        title="Copy to clipboard"
                      >
                        {copiedId === clo.id ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
