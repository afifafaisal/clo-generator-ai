"use client"

import { motion } from "framer-motion"
import { Sparkles, BrainCircuit } from "lucide-react"
import { useAppStore } from "@/store/useAppStore"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"

export default function SkillsPage() {
  const { skills } = useAppStore()

  if (skills.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh] text-center">
        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <BrainCircuit className="w-10 h-10 text-slate-500" />
        </div>
        <h2 className="text-2xl font-semibold text-white mb-2">No Skills Extracted</h2>
        <p className="text-slate-400 max-w-md mb-6">
          Generate CLOs from your content to automatically extract relevant technical and soft skills.
        </p>
        <Button onClick={() => window.location.href = '/dashboard/upload'} className="bg-cyan-600 hover:bg-cyan-700">
          Upload Content
        </Button>
      </div>
    )
  }

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2 flex items-center gap-3">
          Extracted Skills
          <Sparkles className="w-6 h-6 text-cyan-400" />
        </h1>
        <p className="text-slate-400">Automatically identified core competencies from your curriculum.</p>
      </div>

      <div className="flex flex-wrap gap-4">
        {skills.map((skill, index) => (
          <motion.div
            key={`${skill}-${index}`}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
          >
            <div className="group relative flex items-center gap-3 px-5 py-3 rounded-2xl bg-gradient-to-r from-slate-800 to-slate-900 border border-white/10 hover:border-cyan-500/30 shadow-lg hover:shadow-cyan-500/10 transition-all cursor-default overflow-hidden">
              <div className="absolute inset-0 bg-cyan-500/0 group-hover:bg-cyan-500/5 transition-colors" />
              <div className="w-2 h-2 rounded-full bg-cyan-400 shadow-[0_0_8px_rgba(34,211,238,0.8)]" />
              <span className="text-slate-200 font-medium relative z-10">{skill}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
