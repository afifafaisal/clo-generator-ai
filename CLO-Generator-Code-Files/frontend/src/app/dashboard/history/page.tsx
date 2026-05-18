"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { History as HistoryIcon, Clock, BookOpen, Sparkles, Search, Trash2 } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Card, CardContent } from "@/components/ui/card"

export default function HistoryPage() {
  const { history } = useAppStore()
  const [search, setSearch] = useState("")

  const filteredHistory = history.filter(item => 
    new Date(item.date).toLocaleDateString().includes(search) || 
    item.clos.some(c => c.description.toLowerCase().includes(search.toLowerCase())) ||
    item.skills.some(s => s.toLowerCase().includes(search.toLowerCase()))
  )

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
            Generation History
            <HistoryIcon className="w-6 h-6 text-purple-400" />
          </h1>
          <p className="text-slate-400">Access your previously generated curriculum outcomes.</p>
        </div>
        
        <div className="relative w-full md:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search history..." 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-white/5 border border-white/10 rounded-lg pl-10 pr-4 py-2 text-sm text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-purple-500/50"
          />
        </div>
      </div>

      {history.length === 0 ? (
        <div className="flex flex-col items-center justify-center h-[50vh] text-center">
          <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mb-4">
            <Clock className="w-8 h-8 text-slate-500" />
          </div>
          <p className="text-lg font-medium text-slate-300">No history available</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredHistory.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="bg-white/[0.02] border-white/5 hover:border-purple-500/30 transition-colors group">
                <CardContent className="p-6">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="space-y-1">
                      <h3 className="text-lg font-semibold text-slate-200 flex items-center gap-2">
                        Document Analysis
                      </h3>
                      <p className="text-sm text-slate-500 flex items-center gap-2">
                        <Clock className="w-3 h-3" />
                        {new Date(item.date).toLocaleString()}
                      </p>
                    </div>
                    
                    <div className="flex flex-wrap items-center gap-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium">
                        <BookOpen className="w-4 h-4" />
                        {item.clos.length} CLOs
                      </div>
                      <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-medium">
                        <Sparkles className="w-4 h-4" />
                        {item.skills.length} Skills
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  )
}
