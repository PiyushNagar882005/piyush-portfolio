'use client'

import { motion } from 'framer-motion'
import { Mail } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personal } from '@/lib/data'
import ParticlesBg from './particles-bg'

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#050816]">
      <ParticlesBg />

      {/* Glow Background */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-purple-600/30 blur-[120px] rounded-full" />
        <div className="absolute bottom-20 right-10 w-80 h-80 bg-blue-500/20 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      {/* Navbar */}
      <nav className="relative z-10 max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <h1 className="text-xl font-bold bg-gradient-to-r from-pink-400 to-purple-400 bg-clip-text text-transparent">
          Piyush Nagar
        </h1>

        <div className="hidden md:flex gap-8 text-sm text-gray-300">
          <a href="#home" className="text-purple-400 border-b border-purple-400 pb-1">Home</a>
          <a href="#skills" className="hover:text-white">Skills</a>
          <a href="#projects" className="hover:text-white">Portfolio</a>
          <a href="#contact" className="hover:text-white">Contact</a>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">

        {/* Left Side */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm shadow-lg shadow-purple-500/10">
            ✨ Ready to Innovate
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold leading-[0.95]">
            <span className="text-white">AI Engineer</span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Full Stack
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 via-fuchsia-400 to-pink-400 bg-clip-text text-transparent">
              Developer
            </span>
          </h1>

          <h2 className="text-2xl text-gray-200 font-medium">
            AI Solutions For Business
          </h2>

          <p className="text-gray-400 max-w-xl text-lg leading-8">
            Building AI-powered systems that turn real-world problems into
            scalable intelligent products using Python, FastAPI, React,
            Machine Learning, NLP, and RAG technologies.
          </p>

          {/* Tech Pills */}
          <div className="flex flex-wrap gap-3">
            {['Python', 'FastAPI', 'React', 'LangChain', 'MongoDB'].map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-full border border-white/10 bg-white/5 text-sm text-gray-200 backdrop-blur"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Buttons */}
          <div className="flex flex-wrap gap-4 pt-4">
            <a
              href="#projects"
              className="group px-7 py-3 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold shadow-[0_0_30px_rgba(168,85,247,0.35)] hover:scale-105 transition flex items-center gap-2">
              Projects ↗
            </a>

            <a
              href="#contact"
              className="px-7 py-3 rounded-2xl border border-white/15 bg-white/5 text-white font-semibold hover:bg-white/10 transition flex items-center gap-2 backdrop-blur">
              Contact <Mail size={18} />
            </a>
          </div>

          {/* Socials */}
          <div className="flex gap-4 pt-4">
            <a href={personal.github} target="_blank" rel="noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-purple-400 hover:shadow-[0_0_20px_rgba(168,85,247,0.45)] transition">
              <FaGithub className="text-xl" />
            </a>

            <a href={personal.linkedin} target="_blank" rel="noreferrer"
              className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:border-blue-400 hover:shadow-[0_0_20px_rgba(59,130,246,0.45)] transition">
              <FaLinkedin className="text-xl" />
            </a>
          </div>
        </motion.div>

        {/* Right Custom SVG Illustration */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="flex justify-center">

          <svg
            viewBox="0 0 420 420"
            className="w-full max-w-md drop-shadow-[0_0_60px_rgba(99,102,241,0.35)]"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              <linearGradient id="g1" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#8b5cf6"/>
                <stop offset="100%" stopColor="#ec4899"/>
              </linearGradient>
              <linearGradient id="g2" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#1e293b"/>
                <stop offset="100%" stopColor="#0f172a"/>
              </linearGradient>
            </defs>

            <circle cx="210" cy="210" r="170" fill="url(#g1)" opacity="0.12"/>
            <circle cx="210" cy="210" r="120" stroke="#7c3aed" strokeWidth="1" opacity="0.25"/>

            <rect x="80" y="110" width="260" height="170" rx="22" fill="url(#g2)" stroke="#334155"/>
            <rect x="100" y="135" width="220" height="110" rx="14" fill="#0b1220" stroke="#1e293b"/>

            <path d="M120 170 L165 205 L215 160 L300 225" stroke="#8b5cf6" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <circle cx="165" cy="205" r="5" fill="#ec4899"/>
            <circle cx="215" cy="160" r="5" fill="#8b5cf6"/>

            <rect x="140" y="285" width="140" height="16" rx="8" fill="#1e293b"/>
            <rect x="115" y="301" width="190" height="14" rx="7" fill="#0f172a"/>

            <g transform="translate(320 75)">
              <circle cx="0" cy="0" r="26" fill="#111827" stroke="#475569"/>
              <path d="M0 -40 V-28 M0 28 V40 M-40 0 H-28 M28 0 H40 M-28 -28 L-20 -20 M20 20 L28 28 M28 -28 L20 -20 M-20 20 L-28 28" stroke="#cbd5e1" strokeWidth="3" strokeLinecap="round"/>
            </g>

            <g transform="translate(65 255)">
              <circle cx="0" cy="0" r="22" fill="#111827" stroke="#475569"/>
              <path d="M0 -32 V-22 M0 22 V32 M-32 0 H-22 M22 0 H32 M-22 -22 L-16 -16 M16 16 L22 22 M22 -22 L16 -16 M-16 16 L-22 22" stroke="#cbd5e1" strokeWidth="2.5" strokeLinecap="round"/>
            </g>

            <rect x="305" y="170" width="74" height="92" rx="18" fill="#111827" stroke="#475569"/>
            <circle cx="342" cy="216" r="20" stroke="#22d3ee" strokeWidth="3"/>
            <circle cx="342" cy="216" r="7" fill="#22d3ee"/>

            <rect x="18" y="120" width="62" height="44" rx="12" fill="#111827" stroke="#475569"/>
            <path d="M30 145 L48 132 L68 150" stroke="#22d3ee" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>

            <rect x="300" y="18" width="90" height="54" rx="14" fill="#111827" stroke="#475569"/>
            <path d="M315 46 L340 30 L372 58" stroke="#34d399" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </motion.div>
      </div>
    </section>
  )
}