export default function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading number="01" title="About Me" />
        <div className="grid md:grid-cols-3 gap-8 mt-10">
          <div className="md:col-span-2 space-y-4 text-slate-400 leading-relaxed">
            <p>
              Hello! I'm Alex, a developer with a passion for creating beautiful and
              functional things on the internet. My interest in web development started
              back in 2015 when I decided to try editing custom themes — turns out hacking
              together a custom layout taught me a lot about HTML & CSS!
            </p>
            <p>
              Fast-forward to today, I've had the privilege of working at an advertising
              agency, a start-up, a huge corporation, and a student-led design studio.
              My main focus these days is building accessible, inclusive products and
              digital experiences for a variety of clients.
            </p>
            <p>Here are a few technologies I've been working with recently:</p>
            <ul className="grid grid-cols-2 gap-2 font-mono text-sm pt-2">
              {['TypeScript', 'React & Next.js', 'Node.js', 'TailwindCSS', 'PostgreSQL', 'GraphQL'].map((t) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="text-brand">▹</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex justify-center">
            <div className="relative group">
              <div className="absolute inset-0 bg-brand rounded-lg translate-x-4 translate-y-4 group-hover:translate-x-3 group-hover:translate-y-3 transition-transform" />
              <div className="relative w-48 h-48 rounded-lg overflow-hidden border border-brand/40">
                <img
                  src="https://thumbs.dreamstime.com/b/funny-shaggy-dog-his-tongue-hanging-out-his-mouth-funny-shaggy-dog-his-tongue-hanging-out-his-mouth-isolated-white-359300360.jpg"
                  alt="About avatar"
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-center gap-4">
      <h2 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
        <span className="text-brand font-mono mr-2">{number}.</span>
        {title}
      </h2>
      <div className="h-px bg-white/10 w-full" />
    </div>
  );
}
