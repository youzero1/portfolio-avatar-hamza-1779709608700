import { ArrowRight, Download } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="pt-32 pb-20 px-6">
      <div className="max-w-6xl mx-auto flex flex-col-reverse md:flex-row items-center gap-12">
        <div className="flex-1 text-center md:text-left">
          <p className="text-brand font-mono text-sm mb-4">Hi there, my name is</p>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 leading-tight">
            Alex Carter.
          </h1>
          <h2 className="text-3xl md:text-5xl font-bold text-slate-400 mb-6 leading-tight">
            I build things for the web.
          </h2>
          <p className="text-slate-400 max-w-xl mb-8 leading-relaxed mx-auto md:mx-0">
            I'm a full-stack developer specializing in crafting exceptional digital
            experiences. Currently focused on building accessible, human-centered
            products with modern web technologies.
          </p>
          <div className="flex flex-wrap gap-4 justify-center md:justify-start">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              View My Work <ArrowRight size={18} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 border border-white/10 hover:border-brand text-white px-6 py-3 rounded-lg font-medium transition-colors"
            >
              <Download size={18} /> Get In Touch
            </a>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
          <Avatar />
        </div>
      </div>
    </section>
  );
}

function Avatar() {
  return (
    <div className="relative">
      <div className="absolute inset-0 rounded-full bg-gradient-to-tr from-brand to-purple-500 blur-3xl opacity-30" />
      <div className="relative w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-brand/40 glow">
        <img
          src="https://thumbs.dreamstime.com/b/funny-shaggy-dog-his-tongue-hanging-out-his-mouth-funny-shaggy-dog-his-tongue-hanging-out-his-mouth-isolated-white-359300360.jpg"
          alt="Avatar"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  );
}
