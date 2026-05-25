import { Github, Linkedin, Twitter, Codepen } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="py-8 px-6 border-t border-white/5">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-slate-500 text-sm font-mono">
          Designed & Built by Alex Carter
        </p>
        <div className="flex gap-5 text-slate-400">
          <a href="#" aria-label="GitHub" className="hover:text-brand transition-colors">
            <Github size={18} />
          </a>
          <a href="#" aria-label="LinkedIn" className="hover:text-brand transition-colors">
            <Linkedin size={18} />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-brand transition-colors">
            <Twitter size={18} />
          </a>
          <a href="#" aria-label="CodePen" className="hover:text-brand transition-colors">
            <Codepen size={18} />
          </a>
        </div>
      </div>
    </footer>
  );
}
