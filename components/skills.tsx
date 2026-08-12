import { skills } from '@/lib/data'

function SkillGroup({
  title,
  items,
}: {
  title: string
  items: string[]
}) {
  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">{title}</h3>

      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <span
            key={item}
            className="px-3 py-1 rounded-full bg-blue-500/10 border border-blue-400/20 text-sm text-blue-100"
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" className="section">
      <h2 className="text-3xl font-bold mb-10">Skills</h2>

      <div className="grid md:grid-cols-2 gap-6">
        <SkillGroup title="Languages" items={skills.languages} />
        <SkillGroup title="Frontend" items={skills.frontend} />
        <SkillGroup title="Backend" items={skills.backend} />
        <SkillGroup title="Database" items={skills.database} />
        <SkillGroup title="AI / ML" items={skills.ai} />
        <SkillGroup title="Tools" items={skills.tools} />
      </div>
    </section>
  )
}