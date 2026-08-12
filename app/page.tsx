import Hero from '@/components/hero'
import Skills from '@/components/skills'
import Projects from '@/components/projects'
import Education from '@/components/education'
import Achievements from '@/components/achievements'
import Contact from '@/components/contact'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main>
      <Hero />
      <Skills />
      <Projects />
      <Education />
      <Achievements />
      <Contact />
      <Footer />
    </main>
  )
}