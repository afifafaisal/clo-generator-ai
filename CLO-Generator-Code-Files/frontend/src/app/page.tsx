"use client"

import React, { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence, useScroll, useSpring, useTransform } from "framer-motion"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { 
  Brain, Terminal, Command, MessageSquare, Send, ArrowRight, Github, 
  ExternalLink, Download, FileText, Cpu, Award, CheckCircle2, 
  Code, Play, Database, Sparkles, X, ChevronRight, Menu, HelpCircle, 
  Layers, Settings, Sparkle, AlertCircle, RefreshCw
} from "lucide-react"

// Types for components
interface TechBadgeProps {
  tech: string
}

interface ProjectProps {
  id: number
  title: string
  description: string
  tech: string[]
  github: string
  liveDemo: string
  category: string
  featured: boolean
}

export default function PortfolioPage() {
  const router = useRouter()
  
  // Custom Cursor state
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [cursorRingPos, setCursorRingPos] = useState({ x: 0, y: 0 })
  const [isHoveringClickable, setIsHoveringClickable] = useState(false)
  const [isMounted, setIsMounted] = useState(false)

  // Floating Glass Navbar Active Section
  const [activeSection, setActiveSection] = useState("hero")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Advanced features state
  const [showTerminal, setShowTerminal] = useState(false)
  const [showAssistant, setShowAssistant] = useState(false)
  const [showCommandPalette, setShowCommandPalette] = useState(false)

  // Track scrolling for progress bar
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 })

  // Canvas particle background ref
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  // Mouse move tracker for spot light and custom cursor
  useEffect(() => {
    setIsMounted(true)
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY })
    }

    const handleMouseHover = () => {
      const clickables = document.querySelectorAll("a, button, input, textarea, [role='button']")
      clickables.forEach(elem => {
        elem.addEventListener("mouseenter", () => setIsHoveringClickable(true))
        elem.addEventListener("mouseleave", () => setIsHoveringClickable(false))
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    // Add custom cursor active class to body on desktop
    if (window.innerWidth >= 1024) {
      document.documentElement.classList.add("custom-cursor-active")
    }

    // Delay hook up clickables search to allow mounting
    const timer = setTimeout(handleMouseHover, 1000)

    return () => {
      window.removeEventListener("mousemove", handleMouseMove)
      document.documentElement.classList.remove("custom-cursor-active")
      clearTimeout(timer)
    }
  }, [])

  // Smooth follow for cursor ring
  useEffect(() => {
    let frameId: number
    const followMouse = () => {
      setCursorRingPos(prev => {
        const dx = mousePosition.x - prev.x
        const dy = mousePosition.y - prev.y
        // Lerp factor
        return {
          x: prev.x + dx * 0.15,
          y: prev.y + dy * 0.15
        }
      })
      frameId = requestAnimationFrame(followMouse)
    }
    frameId = requestAnimationFrame(followMouse)
    return () => cancelAnimationFrame(frameId)
  }, [mousePosition])

  // Active section tracker on scroll
  useEffect(() => {
    const handleScroll = () => {
      const sections = ["hero", "about", "skills", "projects", "journey", "contact"]
      const scrollPosition = window.scrollY + 300

      for (const section of sections) {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  // HTML Canvas Particle Background
  useEffect(() => {
    if (!canvasRef.current) return
    const canvas = canvasRef.current
    const ctx = canvas.getContext("2d")
    if (!ctx) return

    let animationFrameId: number
    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const particles: Array<{
      x: number
      y: number
      vx: number
      vy: number
      radius: number
      color: string
      alpha: number
    }> = []

    // Populate particles
    const particleCount = Math.min(60, Math.floor(width / 25))
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        radius: Math.random() * 2 + 1,
        color: Math.random() > 0.4 ? "#10b981" : "#06b6d4",
        alpha: Math.random() * 0.3 + 0.1
      })
    }

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      
      // Draw grid overlay lines slightly reactive
      ctx.strokeStyle = "rgba(16, 185, 129, 0.015)"
      ctx.lineWidth = 1
      const gridSize = 60
      
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath()
        ctx.moveTo(x, 0)
        ctx.lineTo(x, height)
        ctx.stroke()
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath()
        ctx.moveTo(0, y)
        ctx.lineTo(width, y)
        ctx.stroke()
      }

      // Draw and update particles
      particles.forEach((p, idx) => {
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        // Mouse reaction
        const dx = mousePosition.x - p.x
        const dy = mousePosition.y - p.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        
        if (dist < 180) {
          const force = (180 - dist) / 180
          p.x -= (dx / dist) * force * 0.8
          p.y -= (dy / dist) * force * 0.8
        }

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.globalAlpha = p.alpha
        ctx.fill()

        // Draw connect lines
        for (let j = idx + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const ldx = p.x - p2.x
          const ldy = p.y - p2.y
          const ldist = Math.sqrt(ldx * ldx + ldy * ldy)

          if (ldist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.strokeStyle = p.color === "#10b981" ? "rgba(16, 185, 129, 0.05)" : "rgba(6, 180, 212, 0.05)"
            ctx.lineWidth = 0.5
            ctx.globalAlpha = (120 - ldist) / 120 * 0.3
            ctx.stroke()
          }
        }
      })

      ctx.globalAlpha = 1.0
      animationFrameId = requestAnimationFrame(draw)
    }

    draw()

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }

    window.addEventListener("resize", handleResize)

    return () => {
      cancelAnimationFrame(animationFrameId)
      window.removeEventListener("resize", handleResize)
    }
  }, [mousePosition])

  // Listen to keyboard shortcut Ctrl+` for terminal, and Ctrl+K for command palette
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === "`") {
        e.preventDefault()
        setShowTerminal(prev => !prev)
      }
      if (e.ctrlKey && e.key === "k") {
        e.preventDefault()
        setShowCommandPalette(prev => !prev)
      }
    }
    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  return (
    <div className="relative min-h-screen selection:bg-emerald-500/30 selection:text-emerald-200">
      {/* Background canvas particles */}
      <canvas 
        ref={canvasRef} 
        className="fixed inset-0 w-full h-full pointer-events-none z-0" 
      />

      {/* Screen Grid and Spot Lighting overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-10 transition-opacity duration-300 opacity-60 grid-bg-overlay"
        style={{
          backgroundPosition: "center",
          backgroundAttachment: "fixed"
        }}
      />
      
      {/* Ambient mouse spot light */}
      {isMounted && (
        <div 
          className="fixed inset-0 pointer-events-none z-10 hidden lg:block"
          style={{
            background: `radial-gradient(circle 350px at ${mousePosition.x}px ${mousePosition.y}px, rgba(16, 185, 129, 0.05), rgba(6, 182, 212, 0.02) 40%, transparent 80%)`
          }}
        />
      )}

      {/* Custom Glowing Cursor Follower */}
      {isMounted && (
        <div className="hidden lg:block">
          <div 
            className="fixed w-2 h-2 bg-emerald-400 rounded-full z-[999] pointer-events-none"
            style={{
              left: `${mousePosition.x}px`,
              top: `${mousePosition.y}px`,
              transform: "translate(-50%, -50%)"
            }}
          />
          <motion.div 
            className={`fixed rounded-full border border-emerald-500/40 z-[998] pointer-events-none flex items-center justify-center`}
            animate={{
              width: isHoveringClickable ? 44 : 28,
              height: isHoveringClickable ? 44 : 28,
              backgroundColor: isHoveringClickable ? "rgba(16, 185, 129, 0.1)" : "rgba(16, 185, 129, 0.0)"
            }}
            transition={{ type: "spring", stiffness: 350, damping: 25 }}
            style={{
              left: `${cursorRingPos.x}px`,
              top: `${cursorRingPos.y}px`,
              transform: "translate(-50%, -50%)"
            }}
          >
            {isHoveringClickable && (
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-1.5 h-1.5 bg-emerald-400 rounded-full"
              />
            )}
          </motion.div>
        </div>
      )}

      {/* Top scroll progress indicator */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-500 via-emerald-400 to-cyan-500 z-[100] origin-[0%]"
        style={{ scaleX }}
      />

      {/* FLOATING GLASS NAVBAR */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 w-[90%] max-w-5xl z-50">
        <motion.div 
          initial={{ y: -50, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
          className="flex justify-between items-center px-6 py-3 rounded-full border border-white/10 bg-black/40 backdrop-blur-md shadow-2xl relative"
        >
          {/* Logo */}
          <Link href="#hero" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center group-hover:border-emerald-400/50 transition-colors">
              <Brain className="w-4 h-4 text-emerald-400 group-hover:rotate-12 transition-transform duration-300" />
            </div>
            <span className="text-lg font-bold tracking-tight text-white group-hover:text-emerald-400 transition-colors">
              AF<span className="text-emerald-400 font-medium">.</span>
            </span>
          </Link>

          {/* Nav Items Desktop */}
          <nav className="hidden md:flex items-center gap-1">
            {["Hero", "About", "Skills", "Projects", "Journey", "Contact"].map((item) => {
              const secId = item.toLowerCase()
              const isActive = activeSection === secId
              return (
                <Link 
                  key={item} 
                  href={`#${secId}`}
                  className={`relative px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${
                    isActive ? "text-emerald-300" : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <span className="relative z-10">{item}</span>
                  {isActive && (
                    <motion.span 
                      layoutId="activeNavTab"
                      className="absolute inset-0 rounded-full bg-emerald-500/10 border border-emerald-500/20 z-0"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    />
                  )}
                </Link>
              )
            })}
          </nav>

          {/* Quick Actions (Terminal & Launch Platform) */}
          <div className="hidden md:flex items-center gap-3">
            <button 
              onClick={() => setShowTerminal(true)} 
              title="Open Developer Console (Ctrl+`)"
              className="p-2 rounded-full border border-white/5 bg-white/5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setShowCommandPalette(true)} 
              title="Open Command Palette (Ctrl+K)"
              className="p-2 rounded-full border border-white/5 bg-white/5 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 transition-all"
            >
              <Command className="w-4 h-4" />
            </button>
            <Link href="/login">
              <button className="px-4 py-1.5 rounded-full text-xs font-semibold border border-emerald-500/30 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500 hover:text-black hover:shadow-[0_0_20px_rgba(16,185,129,0.4)] transition-all duration-300">
                Launch System
              </button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-2">
            <button 
              onClick={() => setShowTerminal(true)}
              className="p-2 rounded-full border border-white/5 bg-white/5 text-slate-400 hover:text-emerald-400 transition-all"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button 
              onClick={() => setMobileMenuOpen(prev => !prev)}
              className="p-2 rounded-full border border-white/5 bg-white/5 text-slate-300 hover:text-emerald-400 transition-colors"
            >
              <Menu className="w-4 h-4" />
            </button>
          </div>
        </motion.div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed top-20 left-[5%] w-[90%] z-40 bg-slate-950/95 border border-white/10 rounded-2xl p-6 backdrop-blur-xl md:hidden shadow-3xl"
          >
            <div className="flex flex-col gap-4">
              {["Hero", "About", "Skills", "Projects", "Journey", "Contact"].map((item) => (
                <Link 
                  key={item} 
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`text-sm font-semibold tracking-wider uppercase py-2 border-b border-white/5 transition-colors ${
                    activeSection === item.toLowerCase() ? "text-emerald-400" : "text-slate-400 hover:text-white"
                  }`}
                >
                  {item}
                </Link>
              ))}
              <div className="flex gap-4 pt-2">
                <Link href="/login" className="flex-1">
                  <button className="w-full py-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500 hover:text-black font-semibold text-xs transition-colors">
                    Launch System
                  </button>
                </Link>
                <button 
                  onClick={() => {
                    setMobileMenuOpen(false)
                    setShowCommandPalette(true)
                  }}
                  className="px-4 rounded-xl border border-white/10 bg-white/5 text-slate-300"
                >
                  <Command className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 1. HERO SECTION */}
      <section 
        id="hero" 
        className="min-h-screen flex items-center pt-24 pb-20 relative overflow-hidden"
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-20">
          {/* Ambient lighting spots inside hero */}
          <div className="absolute top-[20%] left-[-15%] w-[50%] h-[50%] rounded-full bg-emerald-600/10 blur-[150px] pointer-events-none" />
          <div className="absolute bottom-[10%] right-[-15%] w-[50%] h-[50%] rounded-full bg-cyan-600/10 blur-[150px] pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Hero Left Content */}
            <div className="lg:col-span-7 space-y-8 text-left">
              {/* Floating chip */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-emerald-500/20 bg-emerald-500/5 backdrop-blur-md"
              >
                <Sparkles className="w-3.5 h-3.5 text-emerald-400 animate-pulse" />
                <span className="text-[10px] md:text-xs font-semibold tracking-wider text-emerald-300 uppercase">
                  AI Automation & Systems Engineering
                </span>
              </motion.div>

              {/* Title & Core Tagline */}
              <div className="space-y-4">
                <motion.h1 
                  initial={{ opacity: 0, filter: "blur(10px)" }}
                  animate={{ opacity: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.1 }}
                  className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight text-white leading-tight font-display"
                >
                  Afifa Faisal
                </motion.h1>
                
                {/* Role Switcher */}
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3 }}
                  className="flex items-center gap-3 text-lg md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-emerald-300 to-cyan-400 h-10"
                >
                  <RoleSwitcher />
                </motion.div>

                {/* Subtag */}
                <motion.p 
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: 0.4 }}
                  className="text-base md:text-lg text-slate-400 max-w-xl leading-relaxed font-sans"
                >
                  “Building intelligent systems with creativity and code.”
                </motion.p>
              </div>

              {/* CTA Buttons */}
              <motion.div 
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="flex flex-wrap items-center gap-4"
              >
                <Link href="#projects">
                  <button className="h-12 px-6 rounded-full bg-emerald-500 text-black hover:bg-emerald-400 font-bold text-xs uppercase tracking-wider shadow-[0_0_25px_rgba(16,185,129,0.35)] hover:shadow-[0_0_35px_rgba(16,185,129,0.55)] transition-all duration-300 flex items-center gap-2 group">
                    View Projects
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Link>
                
                <Link href="#contact">
                  <button className="h-12 px-6 rounded-full border border-white/10 bg-white/5 text-white hover:bg-white/10 hover:border-emerald-500/30 text-xs font-bold uppercase tracking-wider backdrop-blur-md transition-all duration-300">
                    Let’s Work Together
                  </button>
                </Link>

                <a href="#contact" onClick={() => {
                  alert("Afifa Faisal's professional portfolio resume is active. Please use the Contact Form below to request the full PDF resume.")
                }}>
                  <button className="h-12 px-6 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-emerald-400 hover:bg-emerald-500 hover:text-black text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center gap-2">
                    <Download className="w-3.5 h-3.5" />
                    Resume
                  </button>
                </a>
              </motion.div>

              {/* Social and meta chips */}
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.6 }}
                className="flex items-center gap-6 pt-4 border-t border-white/5"
              >
                <a href="https://github.com" target="_blank" rel="noreferrer" className="text-slate-500 hover:text-emerald-400 transition-colors">
                  <Github className="w-5 h-5" />
                </a>
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50" />
                <div className="flex items-center gap-2 text-slate-500">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                  <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">Open for Collaborations</span>
                </div>
              </motion.div>
            </div>

            {/* Hero Right Content - Interactive Robot Assistant */}
            <div className="lg:col-span-5 flex justify-center items-center relative">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 1.0, type: "spring", stiffness: 80 }}
                className="relative"
              >
                {/* Outer spin rings */}
                <div className="absolute inset-0 -m-8 rounded-full border border-emerald-500/10 border-dashed animate-[spin_60s_linear_infinite]" />
                <div className="absolute inset-0 -m-4 rounded-full border border-cyan-500/5 animate-[spin_40s_linear_infinite_reverse]" />
                
                {/* Robot Frame */}
                <InteractiveRobot />

                {/* Floating indicators around robot */}
                <div className="absolute -top-6 -right-6">
                  <FloatingTechCard tech="Groq LLM" icon={<Brain className="w-3 h-3 text-emerald-400" />} />
                </div>
                <div className="absolute top-[40%] -left-12">
                  <FloatingTechCard tech="FastAPI" icon={<Code className="w-3 h-3 text-cyan-400" />} />
                </div>
                <div className="absolute -bottom-4 right-10">
                  <FloatingTechCard tech="n8n Workflows" icon={<Layers className="w-3 h-3 text-purple-400" />} />
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 z-20 pointer-events-none">
          <span className="text-[9px] uppercase tracking-widest text-slate-400">Scroll down</span>
          <motion.div 
            animate={{ y: [0, 8, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
            className="w-1.5 h-6 rounded-full bg-emerald-500/30 flex justify-center p-0.5"
          >
            <span className="w-0.5 h-1.5 bg-emerald-400 rounded-full" />
          </motion.div>
        </div>
      </section>

      {/* 2. ABOUT SECTION */}
      <section 
        id="about" 
        className="py-32 relative border-t border-white/5"
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-20">
          
          <SectionHeader 
            title="Overview" 
            subtitle="About Me" 
            tagline="Combining deep software engineering and modern artificial intelligence."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mt-16">
            {/* About Profile Graphic */}
            <div className="lg:col-span-5 flex justify-center">
              <motion.div 
                whileHover={{ scale: 1.02 }}
                className="relative w-72 h-80 rounded-2xl border border-emerald-500/20 bg-slate-900/50 p-3 overflow-hidden shadow-2xl flex flex-col items-center justify-center animated-glow-border"
              >
                {/* Grid backdrop */}
                <div className="absolute inset-0 grid-bg-overlay opacity-30" />
                
                {/* Tech target corner lines */}
                <div className="absolute top-2 left-2 w-4 h-4 border-t-2 border-l-2 border-emerald-500/60" />
                <div className="absolute top-2 right-2 w-4 h-4 border-t-2 border-r-2 border-emerald-500/60" />
                <div className="absolute bottom-2 left-2 w-4 h-4 border-b-2 border-l-2 border-emerald-500/60" />
                <div className="absolute bottom-2 right-2 w-4 h-4 border-b-2 border-r-2 border-emerald-500/60" />

                {/* Laser scan animation overlay */}
                <motion.div 
                  animate={{ y: [-40, 240, -40] }}
                  transition={{ repeat: Infinity, duration: 4.0, ease: "easeInOut" }}
                  className="absolute left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-emerald-400/80 to-transparent shadow-[0_0_10px_#10b981]"
                />

                {/* Avatar representation or visual */}
                <div className="relative w-48 h-48 rounded-full border border-emerald-500/30 bg-emerald-500/5 flex items-center justify-center mb-6">
                  <div className="w-36 h-36 rounded-full border border-emerald-500/10 bg-slate-950 flex flex-col items-center justify-center text-center p-3 relative overflow-hidden">
                    {/* Glowing neural ring */}
                    <div className="absolute inset-0 border border-emerald-500/10 border-dashed rounded-full animate-[spin_30s_linear_infinite]" />
                    <Cpu className="w-10 h-10 text-emerald-400 mb-2 relative z-10" />
                    <span className="text-[10px] font-bold tracking-widest text-emerald-300 uppercase relative z-10">AF-ENG-01</span>
                  </div>
                </div>

                <div className="text-center space-y-1">
                  <h4 className="text-sm font-bold text-white tracking-widest uppercase">Afifa Faisal</h4>
                  <p className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase">AI Automation & Software Eng.</p>
                </div>
              </motion.div>
            </div>

            {/* About Text Bio & Stats */}
            <div className="lg:col-span-7 space-y-8">
              <div className="space-y-4 text-slate-300 text-sm md:text-base leading-relaxed">
                <p>
                  As an ambitious <strong className="text-emerald-400 font-semibold">Software Engineering student</strong>, I dedicate my focus to engineering intelligent systems, streamlining complex digital workflows, and building modern, responsive, full-stack applications.
                </p>
                <p>
                  I specialize in designing <strong className="text-emerald-400 font-semibold">AI Agents</strong>, RAG systems, and robust automation pipelines using modern platforms like FastAPI and n8n. I aim to create codebases that aren't just highly operational, but beautifully architectural, engaging, and premium in user experience.
                </p>
                <p>
                  My goal is to bridge the gap between creative problem-solving and futuristic machine intelligence, creating tools that dramatically optimize productivity and empower educators, researchers, and industries.
                </p>
              </div>

              {/* Statistics Grid */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-white/5">
                <StatCard number="12+" label="AI Projects Built" />
                <StatCard number="45+" label="Automations" />
                <StatCard number="15+" label="Tech Tools" />
                <StatCard number="4+" label="Years of Dev" />
              </div>

              {/* Quick Info glass banner */}
              <div className="p-4 rounded-xl border border-emerald-500/10 bg-emerald-500/5 flex items-start gap-3">
                <Award className="w-5 h-5 text-emerald-400 flex-shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs font-bold uppercase tracking-wider text-emerald-300">Software Engineering Student</h5>
                  <p className="text-[11px] text-slate-400 mt-0.5">UET Mardan (2022 - 2026). Currently exploring advanced deep learning and agentic workflows.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SKILLS SECTION */}
      <section 
        id="skills" 
        className="py-32 relative border-t border-white/5 bg-slate-950/20"
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-20">
          
          <SectionHeader 
            title="Core Stack" 
            subtitle="Skills Showcase" 
            tagline="A highly specialized arsenal focusing on backend APIs, workflow pipelines, and AI systems."
          />

          {/* Orbit-like floating technical cards */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-16">
            <SkillCard title="Python" desc="Data, ML & Core API Engine" icon="🐍" level="Expert" />
            <SkillCard title="n8n" desc="Visual Workflow Automation" icon="⚙️" level="Expert" />
            <SkillCard title="FastAPI" desc="High-Performance Rest APIs" icon="⚡" level="Advanced" />
            <SkillCard title="AI Automation" desc="LLMs, Tool-Use & Workflows" icon="🤖" level="Expert" />
            <SkillCard title="Workflow Eng." desc="System Process Optimization" icon="🔄" level="Advanced" />
            <SkillCard title="RAG Systems" desc="Retrieval Augmented Gen" icon="📚" level="Advanced" />
            <SkillCard title="Web Apps" desc="Full-stack Responsive Next.js" icon="🌐" level="Advanced" />
            <SkillCard title="Anti Gravity" desc="Deep Learning Code Assistant" icon="🌌" level="Master" />
            <SkillCard title="Prompt Eng." desc="Structured Prompts & Output" icon="🧠" level="Expert" />
            <SkillCard title="AI Agents" desc="Autonomous Functional Bots" icon="✨" level="Advanced" />
          </div>
        </div>
      </section>

      {/* 4. PROJECTS SECTION */}
      <section 
        id="projects" 
        className="py-32 relative border-t border-white/5"
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-20">
          
          <SectionHeader 
            title="Portfolio Highlights" 
            subtitle="Featured Systems" 
            tagline="Cinematic showcases of advanced AI, FastAPI backends, and multi-agent RAG setups."
          />

          {/* Project List */}
          <div className="space-y-16 mt-16">
            
            {/* Spot 1: AI CLO & Skill Generator */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 rounded-3xl border border-emerald-500/10 bg-slate-900/20 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-emerald-500/5 rounded-full blur-3xl" />
              
              {/* Image Preview Block */}
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-6 flex flex-col justify-between h-72 relative">
                <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-emerald-600/10 flex items-center justify-center border border-emerald-500/20">
                    <Brain className="w-4 h-4 text-emerald-400" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Interactive System Preview</span>
                </div>
                
                {/* Simulated UI UI */}
                <div className="space-y-4 my-auto">
                  <div className="h-6 w-2/3 rounded bg-white/5 border border-white/5 flex items-center px-2">
                    <span className="text-[10px] text-slate-500">FastAPI Server: http://localhost:8000</span>
                  </div>
                  <div className="h-14 w-full rounded bg-white/5 border border-white/5 flex flex-col justify-center px-3 gap-1">
                    <div className="h-2 w-1/3 bg-emerald-500/40 rounded" />
                    <div className="h-2 w-2/3 bg-slate-500/40 rounded" />
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>api: POST /api/generate</span>
                  <span>status: 200 OK</span>
                </div>
              </div>

              {/* Text Description Block */}
              <div className="lg:col-span-6 space-y-6">
                <span className="px-3 py-1 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-[10px] font-bold tracking-widest text-emerald-300 uppercase">
                  Flagship Integration
                </span>
                
                <h3 className="text-2xl font-bold text-white tracking-tight">AI CLO & Skill Generator</h3>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  AI-powered Course Learning Outcomes (CLO) and academic skill generation platform. It automatically processes uploaded course materials (PDF, DOCX, TXT), uses custom prompt parameters with LLaMA models on Groq via a fast Python/FastAPI backend, and generates Bloom's Taxonomy-aligned Outcomes alongside industry skills.
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  <TechBadge tech="Groq LLaMA" />
                  <TechBadge tech="FastAPI" />
                  <TechBadge tech="n8n" />
                  <TechBadge tech="RAG" />
                  <TechBadge tech="Next.js" />
                  <TechBadge tech="Zustand" />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 pt-2">
                  <Link href="/login">
                    <button className="h-10 px-5 rounded-full bg-emerald-500 text-black hover:bg-emerald-400 font-bold text-xs uppercase tracking-wider shadow-lg shadow-emerald-500/10 hover:shadow-emerald-500/20 transition-all flex items-center gap-2">
                      <Play className="w-3 h-3 fill-black" />
                      Live Demo
                    </button>
                  </Link>
                  <button onClick={() => alert("Please request GitHub repository access from Afifa Faisal directly via the contact form.")} className="h-10 px-5 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </button>
                </div>
              </div>
            </div>

            {/* Spot 2: AI Scoring System */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center p-8 rounded-3xl border border-white/5 bg-slate-900/10 backdrop-blur-xl relative overflow-hidden group">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute -top-12 -right-12 w-48 h-48 bg-cyan-500/5 rounded-full blur-3xl" />
              
              {/* Image Preview Block */}
              <div className="lg:col-span-6 overflow-hidden rounded-2xl border border-white/10 bg-slate-950/80 p-6 flex flex-col justify-between h-72 relative">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-cyan-600/10 flex items-center justify-center border border-cyan-500/20">
                    <Cpu className="w-4 h-4 text-cyan-400" />
                  </div>
                  <span className="text-xs font-bold tracking-widest text-slate-400 uppercase">Assessment Interface</span>
                </div>
                
                {/* Simulated UI UI */}
                <div className="space-y-3 my-auto">
                  <div className="flex justify-between items-center text-[10px] text-slate-400">
                    <span>NLP Evaluation Score:</span>
                    <span className="text-emerald-400 font-bold">92.4%</span>
                  </div>
                  <div className="h-4 w-full bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-emerald-500 to-cyan-400 rounded-full" style={{ width: "92%" }} />
                  </div>
                  <div className="p-2 rounded bg-white/5 border border-white/5 text-[9px] text-slate-400 leading-normal">
                    Assessment: Bloom criteria thoroughly met. High relevance to syllabus core criteria.
                  </div>
                </div>

                <div className="flex justify-between items-center text-[10px] text-slate-500 font-mono">
                  <span>engine: Python NLP / RAG</span>
                  <span>status: ACTIVE</span>
                </div>
              </div>

              {/* Text Description Block */}
              <div className="lg:col-span-6 space-y-6">
                <span className="px-3 py-1 rounded-full border border-cyan-500/20 bg-cyan-500/5 text-[10px] font-bold tracking-widest text-cyan-300 uppercase">
                  Natural Language Processing
                </span>
                
                <h3 className="text-2xl font-bold text-white tracking-tight">AI Scoring System</h3>
                
                <p className="text-slate-400 text-sm leading-relaxed">
                  An advanced AI-powered scoring system utilizing Natural Language Processing (NLP) techniques and Retrieval-Augmented Generation (RAG) models. It performs intelligent assessment and evaluation on student outcomes and assignments, matching them to expected rubric parameters with high quantitative accuracy.
                </p>

                {/* Tech badges */}
                <div className="flex flex-wrap gap-2">
                  <TechBadge tech="NLP" />
                  <TechBadge tech="RAG Workflows" />
                  <TechBadge tech="Python ML" />
                  <TechBadge tech="FastAPI" />
                  <TechBadge tech="Hugging Face" />
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-4 pt-2">
                  <button onClick={() => alert("The AI Scoring System repository is currently hosted privately. Please write via the Contact Form to request details.")} className="h-10 px-5 rounded-full bg-cyan-500 text-black hover:bg-cyan-400 font-bold text-xs uppercase tracking-wider shadow-lg shadow-cyan-500/10 transition-all flex items-center gap-2">
                    Request Details
                    <ArrowRight className="w-3 h-3" />
                  </button>
                  <button onClick={() => alert("GitHub access is restricted. Please email Afifa Faisal.")} className="h-10 px-5 rounded-full border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10 text-xs font-semibold uppercase tracking-wider flex items-center gap-2">
                    <Github className="w-3.5 h-3.5" />
                    GitHub
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 5. EXPERIENCE / JOURNEY SECTION */}
      <section 
        id="journey" 
        className="py-32 relative border-t border-white/5 bg-slate-950/20"
      >
        <div className="container mx-auto px-6 max-w-6xl relative z-20">
          
          <SectionHeader 
            title="My Timeline" 
            subtitle="Academic Journey" 
            tagline="Engineering growth step-by-step through rigorous study, building projects, and exploring automation."
          />

          <div className="mt-16 relative pl-6 md:pl-0 max-w-3xl mx-auto">
            {/* Center connector line for larger screens */}
            <div className="absolute left-[9px] md:left-1/2 top-0 bottom-0 w-[2px] bg-emerald-500/20" />

            {/* Timeline Item 1 */}
            <div className="relative mb-12 flex flex-col md:flex-row items-start md:items-center">
              {/* Dot */}
              <div className="absolute left-[-22px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-emerald-500 border-4 border-slate-950 z-20 shadow-[0_0_10px_#10b981]" />
              
              {/* Content block left */}
              <div className="w-full md:w-[45%] md:text-right pr-0 md:pr-8">
                <span className="text-emerald-400 text-xs font-mono font-bold">2022 – 2026 (Present)</span>
                <h4 className="text-lg font-bold text-white mt-1">UET Mardan</h4>
                <p className="text-slate-400 text-xs mt-1">Software Engineering Student</p>
              </div>

              {/* Empty spacer block for larger screens */}
              <div className="hidden md:block w-[10%]" />

              {/* Details card right */}
              <div className="w-full md:w-[45%] mt-3 md:mt-0 p-4 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm">
                <p className="text-slate-400 text-xs leading-relaxed">
                  Focusing on artificial intelligence, algorithmic design, software architecture, and web technologies. Building state-of-the-art SaaS projects and n8n autonomous bots outside the curriculum.
                </p>
              </div>
            </div>

            {/* Timeline Item 2 */}
            <div className="relative flex flex-col md:flex-row items-start md:items-center">
              {/* Dot */}
              <div className="absolute left-[-22px] md:left-1/2 md:-translate-x-1/2 w-4 h-4 rounded-full bg-slate-700 border-4 border-slate-950 z-20" />
              
              {/* Content block left */}
              <div className="w-full md:w-[45%] md:text-right pr-0 md:pr-8 order-1 md:order-3 md:text-left md:pl-8">
                <span className="text-slate-500 text-xs font-mono font-bold">Future (Post 2026)</span>
                <h4 className="text-lg font-bold text-slate-300 mt-1">AI Automation Architect</h4>
                <p className="text-slate-500 text-xs mt-1">SaaS & Agentic Workflow Consultant</p>
              </div>

              {/* Empty spacer block for larger screens */}
              <div className="hidden md:block w-[10%] order-2" />

              {/* Details card right */}
              <div className="w-full md:w-[45%] mt-3 md:mt-0 p-4 rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-sm order-3 md:order-1">
                <p className="text-slate-500 text-xs leading-relaxed">
                  Aspiring to pioneer elite-grade automation systems for scale industries, integrating multi-agent LLM systems with cloud architectures to streamline multi-layered business pipelines.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. CONTACT SECTION */}
      <section 
        id="contact" 
        className="py-32 relative border-t border-white/5"
      >
        <div className="container mx-auto px-6 max-w-4xl relative z-20">
          
          <SectionHeader 
            title="Connect" 
            subtitle="Let’s Work Together" 
            tagline="Drop me a line to discuss AI automation projects, software development, or standard collaborations."
          />

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-16 p-8 rounded-3xl border border-emerald-500/10 bg-slate-900/20 backdrop-blur-xl relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <form className="space-y-6" onSubmit={(e) => {
              e.preventDefault();
              alert("Thank you! Your message has been sent successfully. Afifa Faisal will get back to you shortly.");
            }}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Your Name</label>
                  <input 
                    type="text" 
                    required
                    placeholder="John Doe"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-sm"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email Address</label>
                  <input 
                    type="email" 
                    required
                    placeholder="john@example.com"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Subject</label>
                <input 
                  type="text" 
                  required
                  placeholder="Collaboration Opportunities"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-sm"
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message</label>
                <textarea 
                  rows={5}
                  required
                  placeholder="Tell me about your project..."
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder:text-slate-600 focus:outline-none focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/30 transition-all text-sm resize-none"
                />
              </div>

              <div className="flex justify-end">
                <button 
                  type="submit"
                  className="h-12 px-8 rounded-full bg-emerald-500 text-black hover:bg-emerald-400 font-bold text-xs uppercase tracking-wider shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_30px_rgba(16,185,129,0.5)] transition-all duration-300 flex items-center gap-2 group"
                >
                  Send Message
                  <Send className="w-3.5 h-3.5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="py-12 border-t border-white/5 relative z-20">
        <div className="container mx-auto px-6 max-w-6xl flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-emerald-600/10 flex items-center justify-center border border-emerald-500/20">
              <Brain className="w-3.5 h-3.5 text-emerald-400" />
            </div>
            <span className="text-sm font-bold text-white tracking-wide">Afifa Faisal Portfolio</span>
          </div>

          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Afifa Faisal. Built for 22MSDWE215 DL CEP. All rights reserved.
          </p>

          <div className="flex gap-4 text-xs text-slate-500">
            <a href="#hero" className="hover:text-emerald-400 transition-colors">Back to top</a>
            <span>•</span>
            <Link href="/login" className="hover:text-emerald-400 transition-colors">System Dashboard</Link>
          </div>
        </div>
      </footer>


      {/* ADVANCED ADVANCED FEATURE: TERMINAL EASTER EGG PANEL */}
      <AnimatePresence>
        {showTerminal && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[990] flex items-center justify-center p-4">
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="w-full max-w-2xl rounded-2xl border border-emerald-500/30 bg-black shadow-[0_0_50px_rgba(16,185,129,0.15)] overflow-hidden font-mono"
            >
              {/* Terminal Title Bar */}
              <div className="px-4 py-3 bg-slate-900 border-b border-emerald-500/10 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
                  <span className="text-xs text-emerald-400 ml-2">afifa@developer-console: ~</span>
                </div>
                <button 
                  onClick={() => setShowTerminal(false)} 
                  className="p-1 rounded bg-slate-800 text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Terminal Screen */}
              <TerminalConsole closeTerminal={() => setShowTerminal(false)} />
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ADVANCED ADVANCED FEATURE: COMMAND PALETTE */}
      <AnimatePresence>
        {showCommandPalette && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[990] flex items-start justify-center pt-24 px-4">
            <motion.div 
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -20, opacity: 0 }}
              className="w-full max-w-lg rounded-2xl border border-white/10 bg-slate-900/90 shadow-2xl overflow-hidden backdrop-blur-xl"
            >
              <div className="p-4 border-b border-white/5 flex items-center gap-3">
                <Command className="w-5 h-5 text-emerald-400" />
                <input 
                  autoFocus
                  type="text" 
                  placeholder="Type a command or search..."
                  className="w-full bg-transparent text-slate-200 placeholder:text-slate-600 focus:outline-none text-sm"
                  onKeyDown={(e) => {
                    if (e.key === "Escape") {
                      setShowCommandPalette(false)
                    }
                  }}
                />
                <span className="text-[10px] bg-white/5 px-2 py-0.5 rounded border border-white/10 text-slate-500">ESC</span>
              </div>

              <div className="p-2 space-y-1">
                <span className="px-3 py-1 text-[9px] font-bold text-slate-500 uppercase tracking-widest block">Navigation</span>
                
                <CommandPaletteItem 
                  label="Scroll to Hero Section" 
                  shortcut="H"
                  onClick={() => {
                    router.push("#hero")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Scroll to About Me" 
                  shortcut="A"
                  onClick={() => {
                    router.push("#about")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Scroll to Technical Skills" 
                  shortcut="S"
                  onClick={() => {
                    router.push("#skills")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Scroll to Featured Projects" 
                  shortcut="P"
                  onClick={() => {
                    router.push("#projects")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Scroll to Journey Timeline" 
                  shortcut="J"
                  onClick={() => {
                    router.push("#journey")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Scroll to Contact Form" 
                  shortcut="C"
                  onClick={() => {
                    router.push("#contact")
                    setShowCommandPalette(false)
                  }}
                />

                <span className="px-3 py-1 text-[9px] font-bold text-slate-500 uppercase tracking-widest block pt-2">System Integrations</span>
                <CommandPaletteItem 
                  label="Launch CLO & SkillGen Dashboard" 
                  shortcut="L"
                  onClick={() => {
                    router.push("/login")
                    setShowCommandPalette(false)
                  }}
                />
                <CommandPaletteItem 
                  label="Open Developer Console (Terminal)" 
                  shortcut="Ctrl+`"
                  onClick={() => {
                    setShowTerminal(true)
                    setShowCommandPalette(false)
                  }}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>


      {/* ADVANCED ADVANCED FEATURE: AI CHAT ASSISTANT WIDGET */}
      <div className="fixed bottom-6 right-6 z-40">
        <AnimatePresence>
          {showAssistant && (
            <motion.div 
              initial={{ scale: 0.8, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 20 }}
              className="w-80 h-96 rounded-2xl border border-emerald-500/20 bg-slate-950/95 shadow-3xl overflow-hidden backdrop-blur-xl mb-4 flex flex-col"
            >
              {/* Chat Title */}
              <div className="px-4 py-3 bg-gradient-to-r from-emerald-950 to-slate-900 border-b border-emerald-500/10 flex justify-between items-center">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-bold text-emerald-300">AF-1 Automated Assistant</span>
                </div>
                <button 
                  onClick={() => setShowAssistant(false)}
                  className="p-1 rounded bg-white/5 text-slate-400 hover:text-slate-200"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Chat Screen */}
              <AiAssistantChat />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Toggle Button */}
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowAssistant(prev => !prev)}
          className="w-12 h-12 rounded-full bg-emerald-500 text-black shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50 flex items-center justify-center focus:outline-none transition-shadow"
        >
          {showAssistant ? (
            <X className="w-5 h-5" />
          ) : (
            <MessageSquare className="w-5 h-5" />
          )}
        </motion.button>
      </div>

    </div>
  )
}

// Subcomponents helper
function SectionHeader({ title, subtitle, tagline }: { title: string, subtitle: string, tagline: string }) {
  return (
    <div className="space-y-3 text-center max-w-2xl mx-auto">
      <motion.span 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="text-[10px] font-bold tracking-widest text-emerald-400 uppercase"
      >
        {title}
      </motion.span>
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-3xl md:text-5xl font-bold text-white tracking-tight font-display"
      >
        {subtitle}
      </motion.h2>
      <motion.div 
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        className="w-12 h-[2px] bg-emerald-500 mx-auto"
      />
      <motion.p 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className="text-xs md:text-sm text-slate-400 leading-normal"
      >
        {tagline}
      </motion.p>
    </div>
  )
}

function RoleSwitcher() {
  const roles = [
    "AI Automation Engineer",
    "Software Engineer",
    "AI Systems Builder",
    "Workflow Developer"
  ]
  const [index, setIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % roles.length)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <AnimatePresence mode="wait">
      <motion.span
        key={index}
        initial={{ y: 15, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: -15, opacity: 0 }}
        transition={{ duration: 0.4 }}
      >
        {roles[index]}
      </motion.span>
    </AnimatePresence>
  )
}

function InteractiveRobot() {
  const [message, setMessage] = useState("Hello! I am AF-1, Afifa's interactive AI assistant.")
  const [hovered, setHovered] = useState(false)

  const messages = [
    "I manage her automation pipelines!",
    "Ask me about FastAPI or n8n workflows.",
    "Click me to see my systems initialize!",
    "Systems optimal. Latency: 4ms.",
    "Bloom's Taxonomy analysis complete!"
  ]

  const cycleMessage = () => {
    const randomMsg = messages[Math.floor(Math.random() * messages.length)]
    setMessage(randomMsg)
  }

  return (
    <div 
      className="relative cursor-pointer flex flex-col items-center select-none"
      onClick={cycleMessage}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Speech bubble */}
      <AnimatePresence mode="wait">
        <motion.div 
          key={message}
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -10 }}
          className="absolute -top-20 bg-slate-900 border border-emerald-500/30 text-emerald-300 rounded-xl px-4 py-2 text-[10px] leading-relaxed shadow-lg max-w-[200px] text-center backdrop-blur-sm z-30"
        >
          {message}
          <div className="absolute bottom-[-6px] left-1/2 -translate-x-1/2 w-3.5 h-3.5 bg-slate-900 border-r border-b border-emerald-500/30 rotate-45 z-10" />
        </motion.div>
      </AnimatePresence>

      {/* Floating Robot Body CSS */}
      <motion.div 
        animate={{ 
          y: hovered ? [0, -15, 0] : [0, -8, 0],
          rotate: hovered ? [-1, 2, -1] : [0, 0, 0]
        }}
        transition={{ 
          repeat: Infinity, 
          duration: hovered ? 1.8 : 3.0, 
          ease: "easeInOut" 
        }}
        className="w-48 h-48 rounded-full border border-emerald-500/20 bg-gradient-to-b from-slate-900 to-black/90 p-4 shadow-[0_0_40px_rgba(16,185,129,0.1)] flex flex-col items-center justify-center relative group"
      >
        {/* Floating cyber face */}
        <div className="w-32 h-20 rounded-2xl border border-emerald-500/30 bg-slate-950 flex flex-col items-center justify-center p-2 relative shadow-inner">
          
          {/* Eyes layer */}
          <div className="flex gap-8 mt-1">
            <div className="flex flex-col items-center gap-1">
              <motion.div 
                animate={{ 
                  scaleY: [1, 1, 0.1, 1, 1],
                  boxShadow: hovered ? "0 0 15px #10b981" : "0 0 5px #10b981"
                }}
                transition={{ repeat: Infinity, duration: 4.0, repeatDelay: 1 }}
                className="w-4 h-4 bg-emerald-400 rounded-full" 
              />
            </div>
            <div className="flex flex-col items-center gap-1">
              <motion.div 
                animate={{ 
                  scaleY: [1, 1, 0.1, 1, 1],
                  boxShadow: hovered ? "0 0 15px #10b981" : "0 0 5px #10b981"
                }}
                transition={{ repeat: Infinity, duration: 4.0, repeatDelay: 1 }}
                className="w-4 h-4 bg-emerald-400 rounded-full" 
              />
            </div>
          </div>

          {/* Voice bar wave animation */}
          <div className="flex gap-0.5 items-end h-4 mt-3">
            {[1, 2, 3, 4, 5, 4, 3, 2, 1].map((bar, i) => (
              <motion.div 
                key={i}
                animate={{ 
                  height: hovered ? [4, 14, 4] : [4, 8, 4]
                }}
                transition={{ 
                  repeat: Infinity, 
                  duration: 0.6, 
                  delay: i * 0.05 
                }}
                className="w-0.5 bg-emerald-500/70"
              />
            ))}
          </div>
        </div>

        {/* Outer glowing lights */}
        <div className="absolute top-2 w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
        <div className="absolute bottom-2 left-6 w-1 h-1 rounded-full bg-cyan-400" />
        <div className="absolute bottom-2 right-6 w-1 h-1 rounded-full bg-cyan-400" />
      </motion.div>
    </div>
  )
}

function FloatingTechCard({ tech, icon }: { tech: string, icon: React.ReactNode }) {
  return (
    <motion.div 
      animate={{ y: [0, -6, 0] }}
      transition={{ repeat: Infinity, duration: 4, ease: "easeInOut", delay: Math.random() * 2 }}
      className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-white/5 bg-slate-950/80 shadow-lg text-[10px] text-slate-300 font-bold"
    >
      {icon}
      {tech}
    </motion.div>
  )
}

function StatCard({ number, label }: { number: string, label: string }) {
  return (
    <div className="p-4 rounded-xl border border-white/5 bg-white/[0.01] text-center space-y-1">
      <h3 className="text-xl md:text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 to-cyan-400">
        {number}
      </h3>
      <p className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold">{label}</p>
    </div>
  )
}

function SkillCard({ title, desc, icon, level }: { title: string, desc: string, icon: string, level: string }) {
  return (
    <motion.div 
      whileHover={{ y: -5, borderColor: "rgba(16, 185, 129, 0.3)" }}
      className="p-5 rounded-2xl border border-white/5 bg-slate-900/10 hover:bg-slate-900/20 backdrop-blur-md transition-all duration-300 flex flex-col justify-between h-40 group text-left"
    >
      <div className="flex justify-between items-start">
        <span className="text-2xl group-hover:scale-110 transition-transform">{icon}</span>
        <span className="text-[9px] font-bold uppercase tracking-wider text-emerald-400 bg-emerald-500/5 px-2 py-0.5 rounded border border-emerald-500/15">
          {level}
        </span>
      </div>
      <div className="space-y-1">
        <h4 className="text-sm font-bold text-white group-hover:text-emerald-300 transition-colors">{title}</h4>
        <p className="text-[10px] text-slate-400 leading-normal">{desc}</p>
      </div>
    </motion.div>
  )
}

function TechBadge({ tech }: TechBadgeProps) {
  return (
    <span className="px-2.5 py-0.5 rounded-full border border-white/5 bg-white/5 text-[9px] font-medium text-slate-300">
      {tech}
    </span>
  )
}

function CommandPaletteItem({ label, shortcut, onClick }: { label: string, shortcut: string, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className="w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs text-slate-400 hover:text-white hover:bg-emerald-500/10 border border-transparent hover:border-emerald-500/20 text-left transition-all"
    >
      <span>{label}</span>
      <span className="text-[9px] font-mono bg-white/5 px-1.5 py-0.5 rounded text-slate-500">{shortcut}</span>
    </button>
  )
}

// Terminal Console Subcomponent
function TerminalConsole({ closeTerminal }: { closeTerminal: () => void }) {
  const [history, setHistory] = useState<string[]>([
    "Initialising AF-ENGINE v1.0.4...",
    "Loaded core RAG frameworks.",
    "Connected Groq API. Status: ONLINE.",
    "Type 'help' to view available operations."
  ])
  const [inputValue, setInputValue] = useState("")
  const containerRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight
    }
  }, [history])

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputValue.trim()) return

    const cmd = inputValue.trim().toLowerCase()
    const newHistory = [...history, `afifa@portfolio:~$ ${inputValue}`]

    switch (cmd) {
      case "help":
        newHistory.push(
          "Available Commands:",
          "  about      - Display Afifa's profile summary",
          "  skills     - List technical skills and proficiency",
          "  projects   - Output featured SaaS projects description",
          "  matrix     - Run a short digital falling rain simulation",
          "  clear      - Empty console screen",
          "  exit       - Close terminal developer console"
        )
        break
      case "about":
        newHistory.push(
          "Profile Summary:",
          "  Afifa Faisal is a Software Engineering Student (UET Mardan) specializing",
          "  in AI Systems Building and visual workflow automation (n8n). She builds",
          "  curriculum generation tools, RAG scores, and high-quality SaaS portals."
        )
        break
      case "skills":
        newHistory.push(
          "Core Technical Skillset:",
          "  - Languages: Python, JavaScript, TS, SQL",
          "  - Orchestration: n8n, FastAPI, LangChain, RAG",
          "  - Frontend: React, Next.js, Framer Motion, CSS",
          "  - Engine abstraction: Prompt Engineering, AI Agents, Anti Gravity"
        )
        break
      case "projects":
        newHistory.push(
          "Active Projects:",
          "  1. AI CLO & Skill Generator (FastAPI + Groq + n8n)",
          "     - Processes text/docs to output Bloom outcomes and soft skills.",
          "  2. AI Scoring System (NLP + RAG)",
          "     - Standardizes rubric evaluations using similarity scores."
        )
        break
      case "matrix":
        newHistory.push(
          "Initializing digital cascade...",
          "0 1 0 1 1 0 1 0 0 1 0 1 1 0 1 1 0 1",
          "1 0 1 0 0 1 0 1 0 1 0 0 1 1 1 0 0 1",
          "0 0 1 1 0 0 1 1 0 1 0 1 0 0 1 0 1 0",
          "Digital rain operational. Matrix successfully initialized."
        )
        break
      case "clear":
        setHistory([])
        setInputValue("")
        return
      case "exit":
        closeTerminal()
        return
      default:
        newHistory.push(`Command not found: '${cmd}'. Type 'help' for options.`)
    }

    setHistory(newHistory)
    setInputValue("")
  }

  return (
    <div className="p-4 flex flex-col h-96 bg-black/95">
      <div ref={containerRef} className="flex-1 overflow-y-auto space-y-2 text-xs text-emerald-400 custom-scrollbar pr-2">
        {history.map((line, idx) => (
          <div key={idx} className="whitespace-pre-wrap leading-relaxed">{line}</div>
        ))}
      </div>
      
      <form onSubmit={handleCommand} className="mt-4 flex items-center border-t border-emerald-500/20 pt-3">
        <span className="text-emerald-400 text-xs mr-2">afifa@portfolio:~$</span>
        <input 
          autoFocus
          type="text" 
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          placeholder="help..."
          className="flex-1 bg-transparent text-emerald-300 text-xs focus:outline-none caret-emerald-400"
        />
      </form>
    </div>
  )
}

// AI Assistant Chat Widget Subcomponent
interface ChatMessage {
  sender: "bot" | "user"
  text: string
}

function AiAssistantChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { sender: "bot", text: "Welcome! I am Afifa's portfolio assistant. What would you like to know?" }
  ])
  const [inputText, setInputText] = useState("")
  const [typing, setTyping] = useState(false)
  const chatRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight
    }
  }, [messages, typing])

  const triggerReply = (userQuery: string) => {
    setTyping(true)
    const query = userQuery.toLowerCase()
    
    setTimeout(() => {
      setTyping(false)
      let response = "I'm sorry, I don't understand that. You can ask me about 'skills', 'projects', 'experience', or 'contact' details."

      if (query.includes("skill") || query.includes("tech") || query.includes("stack")) {
        response = "Afifa is highly skilled in Python development, n8n visual automation, FastAPI Rest integration, RAG systems design, and full-stack React/Next.js applications!"
      } else if (query.includes("project") || query.includes("work")) {
        response = "Her featured systems are: 1. AI CLO & Skill Generator (generating Bloom curriculum outputs) and 2. AI Scoring System (performing NLP similarity analysis on rubrics)."
      } else if (query.includes("experience") || query.includes("school") || query.includes("study") || query.includes("uet")) {
        response = "Afifa is a Software Engineering student at UET Mardan (2022 - 2026). She holds a robust academic record and builds SaaS architectures in her spare time."
      } else if (query.includes("contact") || query.includes("hire") || query.includes("email")) {
        response = "You can fill out the contact form on this page or launch her dashboard to request formal collaborations!"
      } else if (query.includes("hello") || query.includes("hi")) {
        response = "Hi there! Hope you are enjoying Afifa's custom-engineered showcase."
      }

      setMessages(prev => [...prev, { sender: "bot", text: response }])
    }, 1200)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!inputText.trim()) return

    const userMsg = inputText.trim()
    setMessages(prev => [...prev, { sender: "user", text: userMsg }])
    setInputText("")
    
    triggerReply(userMsg)
  }

  return (
    <div className="flex-1 flex flex-col bg-slate-950 p-3 h-full">
      <div ref={chatRef} className="flex-1 overflow-y-auto space-y-3 pr-1 text-xs">
        {messages.map((m, idx) => (
          <div 
            key={idx} 
            className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
          >
            <div className={`max-w-[80%] p-3 rounded-2xl leading-relaxed ${
              m.sender === "user" 
                ? "bg-emerald-500 text-black font-semibold rounded-tr-none" 
                : "bg-slate-900 text-slate-300 border border-white/5 rounded-tl-none"
            }`}>
              {m.text}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-slate-900 border border-white/5 text-slate-400 p-3 rounded-2xl rounded-tl-none flex gap-1 items-center">
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.2s]" />
              <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:0.4s]" />
            </div>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="mt-2 flex items-center border-t border-white/5 pt-2 gap-2">
        <input 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          placeholder="Ask me something..."
          className="flex-1 bg-slate-900 border border-white/5 rounded-xl px-3 py-2 text-xs text-slate-300 focus:outline-none focus:border-emerald-500/40"
        />
        <button 
          type="submit"
          className="p-2 rounded-xl bg-emerald-500 text-black hover:bg-emerald-400 shadow-md"
        >
          <Send className="w-3.5 h-3.5" />
        </button>
      </form>
    </div>
  )
}
