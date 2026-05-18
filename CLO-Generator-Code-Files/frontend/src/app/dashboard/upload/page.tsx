"use client"

import { useState, useRef } from "react"
import { useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Upload, File, FileText, X, AlertCircle, Loader2, Sparkles, Brain } from "lucide-react"
import axios from "axios"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useAppStore } from "@/store/useAppStore"

export default function UploadPage() {
  const router = useRouter()
  const fileInputRef = useRef<HTMLInputElement>(null)
  const { 
    inputText, 
    setInputText, 
    uploadedFile, 
    setUploadedFile, 
    isProcessing, 
    setIsProcessing,
    setRawResult,
    setClos,
    setSkills,
    addToHistory
  } = useAppStore()

  const [dragActive, setDragActive] = useState(false)
  const [error, setError] = useState("")

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault()
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  const handleFile = (file: File) => {
    setError("")
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document', 'text/plain']
    if (!validTypes.includes(file.type) && !file.name.endsWith('.docx') && !file.name.endsWith('.pdf') && !file.name.endsWith('.txt')) {
      setError("Please upload a valid PDF, DOCX, or TXT file.")
      return
    }
    if (file.size > 10 * 1024 * 1024) {
      setError("File size must be less than 10MB.")
      return
    }
    setUploadedFile(file)
  }

  const parseAIResult = (raw: string) => {
    // Simple parsing logic based on AI engine prompt format
    const closSection = raw.split(/Skills:/i)[0] || raw;
    const skillsSection = raw.split(/Skills:/i)[1] || "";

    const cloLines = closSection.split('\n').filter(l => l.match(/^\d+\./) || l.includes('-'))
    const clos = cloLines.map((line, i) => {
      // Try to extract Bloom level from brackets e.g. [Understand] - ...
      // or from bold text e.g. **Understand** - ...
      const match = line.match(/\[(.*?)\]\s*-\s*(.*)/) || line.match(/\*\*(.*?)\*\*\s*(?:\|\s*.*?\s*)?-\s*(.*)/)
      
      if (match) {
        return { id: `clo-${Date.now()}-${i}`, bloomLevel: match[1], description: match[2] }
      }
      return { id: `clo-${Date.now()}-${i}`, bloomLevel: "Apply", description: line.replace(/^\d+\.\s*/, '').replace(/\*\*(.*?)\*\*\s*(?:\|\s*.*?\s*)?-\s*/, '') }
    }).filter(c => c.description.trim().length > 0);

    const skillLines = skillsSection.split('\n').filter(l => l.trim().startsWith('-') || l.trim().startsWith('*') || /^\d+\./.test(l.trim()))
    const skills = skillLines.map(s => s.replace(/^[-*]\s*/, '').replace(/^\d+\.\s*/, '').replace(/\*\*/g, '').trim()).filter(Boolean);

    return { clos, skills }
  }

  const handleGenerate = async () => {
    if (!inputText.trim() && !uploadedFile) {
      setError("Please provide course content via text or file upload.")
      return
    }

    setIsProcessing(true)
    setError("")

    try {
      const formData = new FormData()
      formData.append("text", inputText)
      if (uploadedFile) {
        formData.append("file", uploadedFile)
      }

      // We are connecting to the FastAPI backend running on port 8000
      const response = await axios.post("http://localhost:8000/api/generate", formData, {
        headers: { "Content-Type": "multipart/form-data" }
      })

      const raw = response.data.result
      setRawResult(raw)
      
      const parsed = parseAIResult(raw)
      setClos(parsed.clos)
      setSkills(parsed.skills)

      addToHistory({
        id: `hist-${Date.now()}`,
        date: new Date().toISOString(),
        clos: parsed.clos,
        skills: parsed.skills
      })

      router.push('/dashboard/clo')

    } catch (err: any) {
      console.error(err)
      setError(err.response?.data?.detail || "An error occurred during generation. Is the backend running?")
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">Upload Content</h1>
        <p className="text-slate-400">Provide your syllabus, lecture notes, or course description to generate learning outcomes.</p>
      </div>

      <Card className="bg-[#0f172a] border-white/5 shadow-2xl">
        <CardContent className="p-8 space-y-8">
          
          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-300">Paste Course Content</label>
            <textarea
              className="w-full h-40 bg-black/40 border border-white/10 rounded-xl p-4 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none transition-all"
              placeholder="E.g., This course covers the fundamentals of artificial intelligence, including machine learning, neural networks, and natural language processing..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isProcessing}
            />
          </div>

          <div className="flex items-center gap-4 py-2">
            <div className="h-px bg-white/10 flex-1"></div>
            <span className="text-xs text-slate-500 font-medium uppercase tracking-wider">OR</span>
            <div className="h-px bg-white/10 flex-1"></div>
          </div>

          <div className="space-y-4">
            <label className="text-sm font-medium text-slate-300">Upload Document (PDF, DOCX, TXT)</label>
            
            {!uploadedFile ? (
              <div 
                className={`relative group border-2 border-dashed rounded-xl p-12 text-center transition-all ${
                  dragActive ? "border-blue-500 bg-blue-500/5" : "border-white/10 hover:border-white/20 hover:bg-white/[0.02]"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  ref={fileInputRef}
                  type="file"
                  className="hidden"
                  accept=".pdf,.docx,.txt"
                  onChange={handleChange}
                  disabled={isProcessing}
                />
                
                <div className="flex flex-col items-center justify-center space-y-4 pointer-events-none">
                  <div className={`p-4 rounded-full transition-colors ${dragActive ? "bg-blue-500/20 text-blue-400" : "bg-white/5 text-slate-400 group-hover:text-blue-400"}`}>
                    <Upload className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200 mb-1">
                      <button 
                        type="button"
                        className="text-blue-400 hover:text-blue-300 font-semibold pointer-events-auto"
                        onClick={() => fileInputRef.current?.click()}
                        disabled={isProcessing}
                      >
                        Click to upload
                      </button>{" "}
                      or drag and drop
                    </p>
                    <p className="text-xs text-slate-500">Maximum file size 10MB</p>
                  </div>
                </div>
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex items-center justify-between p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl"
              >
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div className="truncate">
                    <p className="text-sm font-medium text-slate-200 truncate">{uploadedFile.name}</p>
                    <p className="text-xs text-slate-400">{(uploadedFile.size / 1024 / 1024).toFixed(2)} MB</p>
                  </div>
                </div>
                <button 
                  onClick={() => setUploadedFile(null)}
                  disabled={isProcessing}
                  className="p-2 text-slate-400 hover:text-red-400 hover:bg-white/5 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </motion.div>
            )}
          </div>

          <AnimatePresence>
            {error && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="flex items-center gap-2 text-red-400 text-sm bg-red-400/10 p-3 rounded-lg border border-red-400/20"
              >
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-4 flex justify-end">
            <Button 
              size="lg" 
              onClick={handleGenerate}
              disabled={isProcessing || (!inputText.trim() && !uploadedFile)}
              className="relative w-full sm:w-auto min-w-[200px] bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white border-0 overflow-hidden group"
            >
              {isProcessing ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-5 h-5 animate-spin" />
                  AI is processing...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 group-hover:scale-110 transition-transform" />
                  Generate AI Outcomes
                </span>
              )}
              
              {/* Processing Animation Overlay */}
              {isProcessing && (
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                  initial={{ x: '-100%' }}
                  animate={{ x: '200%' }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: 'linear' }}
                />
              )}
            </Button>
          </div>

        </CardContent>
      </Card>

      {/* AI Process Timeline placeholder */}
      <AnimatePresence>
        {isProcessing && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="p-6 rounded-xl bg-blue-900/20 border border-blue-500/20"
          >
            <h3 className="text-sm font-medium text-blue-400 mb-4 flex items-center gap-2">
              <Brain className="w-4 h-4" /> System analyzing academic concepts
            </h3>
            <div className="space-y-3">
              <LoadingStep text="Extracting key terminology" delay={0} />
              <LoadingStep text="Mapping cognitive levels to Bloom's Taxonomy" delay={1.5} />
              <LoadingStep text="Structuring learning outcomes" delay={3} />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function LoadingStep({ text, delay }: { text: string, delay: number }) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay }}
      className="flex items-center gap-3 text-sm text-slate-300"
    >
      <div className="w-4 h-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin" />
      {text}
    </motion.div>
  )
}
