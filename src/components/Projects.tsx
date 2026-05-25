import { ExternalLink, Github, Folder } from 'lucide-react';

type Project = {
  title: string;
  description: string;
  tags: string[];
  github?: string;
  live?: string;
};

const projects: Project[] = [
  {
    title: 'Halcyon Theme',
    description:
      'A minimal, dark blue theme for VS Code, Sublime Text, Atom, iTerm, and more. Available on Visual Studio Marketplace.',
    tags: ['VS Code', 'Sublime Text', 'Atom', 'iTerm'],
    github: '#',
    live: '#',
  },
  {
    title: 'Spotify Profile',
    description:
      'A web app for visualizing personalized Spotify data. View your top artists, top tracks, recently played, and more.',
    tags: ['React', 'Express', 'Spotify API', 'Heroku'],
    github: '#',
    live: '#',
  },
  {
    title: 'Build a Spotify Connected App',
    description:
      'A comprehensive video course teaching how to build a web app with the Spotify Web API. Topics covered include the OAuth flow and React hooks.',
    tags: ['React', 'Styled Components', 'Express', 'Node'],
    github: '#',
    live: '#',
  },
  {
    title: 'OctoProfile',
    description:
      'A nicer look at your GitHub profile and repo stats. Includes language-based filters for repos.',
    tags: ['Next.js', 'Chart.js', 'GitHub API'],
    github: '#',
    live: '#',
  },
  {
    title: 'Course Dashboard',
    description:
      'A clean dashboard application built for tracking online learning progress with charts and visualizations.',
    tags: ['TypeScript', 'React', 'TailwindCSS'],
    github: '#',
    live: '#',
  },
  {
    title: 'Weather Forecast',
    description:
      'A sleek weather application that provides accurate forecasts with beautiful, animated weather illustrations.',
    tags: ['React', 'OpenWeather API', 'Vite'],
    github: '#',
    live: '#',
  },
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white whitespace-nowrap">
            <span className="text-brand font-mono mr-2">02.</span>
            Things I've Built
          </h2>
          <div className="h-px bg-white/10 w-full" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((p) => (
            <article
              key={p.title}
              className="group bg-[#111122] hover:bg-[#15152a] border border-white/5 hover:border-brand/40 rounded-xl p-6 transition-all hover:-translate-y-1"
            >
              <div className="flex items-center justify-between mb-6">
                <Folder className="text-brand" size={36} />
                <div className="flex gap-3">
                  {p.github && (
                    <a
                      href={p.github}
                      className="text-slate-400 hover:text-brand transition-colors"
                      aria-label="GitHub"
                    >
                      <Github size={20} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      className="text-slate-400 hover:text-brand transition-colors"
                      aria-label="Live demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 group-hover:text-brand transition-colors">
                {p.title}
              </h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">{p.description}</p>
              <ul className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-xs text-slate-500">
                {p.tags.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
