'use client'

import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'

const projects = [
  {
    title: 'Student Dropout Prediction',
    description:
      'ML system that predicts student dropout risk and provides actionable insights.',
    tags: ['ML', 'Python'],
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop',
    github: 'https://github.com/PiyushNagar882005/student_dropout_system',
    demo: 'https://github.com/PiyushNagar882005/student_dropout_system',
  },
  {
    title: 'Spotify Music Agent',
    description:
      'AI-powered Spotify assistant with FastAPI backend and React frontend.',
    tags: ['FastAPI', 'React'],
    image:
      'https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1200&auto=format&fit=crop',
    github: 'https://github.com/PiyushNagar882005',
    demo: 'https://chat-bot-e1r2.onrender.com',
  },
  {
    title: 'College Student Chatbot',
    description:
      'RAG chatbot using LangChain, ChromaDB, and Ollama for contextual Q&A.',
    tags: ['RAG', 'LangChain'],
    image:
      'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=1200&auto=format&fit=crop',
    github: 'https://github.com/PiyushNagar882005',
    demo: 'https://github.com/PiyushNagar882005',
  },
  {
    title: 'Face Recognition System',
    description:
      'DeepFace + MongoDB based face recognition application with Gradio UI.',
    tags: ['CV', 'DeepFace'],
    image:
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?q=80&w=1200&auto=format&fit=crop',
    github: 'https://github.com/PiyushNagar882005',
    demo: 'https://github.com/PiyushNagar882005',
  },
]

export default function Projects() {
  return (
    <section id="projects" className="section bg-black">
      <div className="text-center mb-16">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-purple-500/30 bg-purple-500/10 text-purple-300 text-sm mb-4">
          🚀 Portfolio
        </div>

        <h2 className="text-4xl md:text-5xl font-extrabold mb-4">
          Featured <span className="text-purple-400">Projects</span>
        </h2>

        <p className="text-gray-400 max-w-2xl mx-auto text-lg">
          A collection of AI, ML, NLP, and full-stack projects with real-world
          deployment experience.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project) => (
          <motion.div
            key={project.title}
            whileHover={{ rotateX: 4, rotateY: -4, y: -8 }}
            transition={{ type: 'spring', stiffness: 220, damping: 18 }}
            style={{ transformStyle: 'preserve-3d' }}
            className="group rounded-3xl border border-white/10 bg-[#090909] overflow-hidden hover:border-purple-500/40 hover:shadow-[0_0_50px_rgba(168,85,247,0.22)] transition-all duration-300"
          >
            {/* Image */}
            <div className="relative h-56 overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
            </div>

            {/* Content */}
            <div className="p-6 space-y-5">
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-blue-200 font-medium"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold text-white">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7">
                {project.description}
              </p>

              {/* Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl border border-white/10 bg-white/5 py-3 text-white font-semibold hover:bg-white/10 hover:border-purple-400 transition"
                >
                  <FaGithub />
                  GitHub
                </a>

                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-purple-600 to-pink-600 py-3 text-white font-semibold shadow-[0_0_25px_rgba(168,85,247,0.3)] hover:scale-[1.02] transition"
                >
                  <ExternalLink size={18} />
                  Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  )
}