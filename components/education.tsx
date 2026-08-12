export default function Education() {
  return (
    <section id="education" className="section">
      <h2 className="text-3xl font-bold mb-10">Education</h2>

      <div className="card">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2">
          <div>
            <h3 className="text-xl font-semibold">
              Shri Vaishnav Vidyapeeth Vishwavidyalaya
            </h3>

            <p className="text-gray-300">
              B.Tech – Computer Science and Business Systems (TCS Collaboration)
            </p>
          </div>

          <span className="text-blue-400 font-medium">
            2023 – 2027
          </span>
        </div>

        <p className="mt-4 text-gray-200">
          Current CGPA: <strong>8.57 / 10</strong>
        </p>
      </div>
    </section>
  )
}