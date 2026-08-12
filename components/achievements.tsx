export default function Achievements() {
  const items = [
    'Practicing Data Structures and Algorithms regularly.',
    'Built AI and web-based projects with practical implementation experience.',
    'Participated in Smart India Hackathon (SIH).',
    'Completed AI for Beginners certification by HP Life.',
    'Strong interest in AI, Data Science, and intelligent computing systems.',
  ]

  return (
    <section id="achievements" className="section">
      <h2 className="text-3xl font-bold mb-10">
        Achievements & Certifications
      </h2>

      <div className="card">
        <ul className="space-y-4 text-gray-300">
          {items.map((item) => (
            <li key={item} className="flex gap-3">
              <span className="text-blue-400 mt-1">•</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}