type Skill = { name: string; level: number };

const skills: Skill[] = [
  { name: 'React / Next.js', level: 95 },
  { name: 'TypeScript', level: 90 },
  { name: 'Node.js / Express', level: 85 },
  { name: 'TailwindCSS', level: 92 },
  { name: 'PostgreSQL / Prisma', level: 80 },
  { name: 'GraphQL', level: 75 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
            <span className="text-brand font-mono mr-2">03.</span>
            My Skills
          </h2>
          <div className="h-px bg-white/10 w-full" />
        </div>

        <div className="grid md:grid-cols-2 gap-x-12 gap-y-6">
          {skills.map((s) => (
            <div key={s.name}>
              <div className="flex justify-between mb-2">
                <span className="text-slate-200 font-medium">{s.name}</span>
                <span className="text-brand font-mono text-sm">{s.level}%</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-brand to-purple-500 rounded-full transition-all duration-700"
                  style={{ width: `${s.level}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
