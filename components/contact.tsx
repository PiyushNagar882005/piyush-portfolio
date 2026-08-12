import { Mail, MapPin } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import { personal } from '@/lib/data'

export default function Contact() {
  return (
    <section id="contact" className="section">
      <h2 className="text-3xl font-bold mb-10">Contact</h2>

      <div className="card space-y-6">

        <a
          href={`mailto:${personal.email}`}
          className="flex items-center gap-4 hover:text-blue-400 transition"
        >
          <Mail />
          <span>{personal.email}</span>
        </a>

        <a
          href={personal.linkedin}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 hover:text-blue-400 transition"
        >
          <FaLinkedin className="text-xl" />
          <span>LinkedIn Profile</span>
        </a>

        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-4 hover:text-blue-400 transition"
        >
          <FaGithub className="text-xl" />
          <span>GitHub Profile</span>
        </a>

        <div className="flex items-center gap-4 text-gray-300">
          <MapPin />
          <span>Indore, Madhya Pradesh, India</span>
        </div>

      </div>
    </section>
  )
}