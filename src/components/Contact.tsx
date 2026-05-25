import { useState } from 'react';
import { Mail, Send, CheckCircle2 } from 'lucide-react';

type FormState = {
  name: string;
  email: string;
  message: string;
};

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', message: '' });
  const [sent, setSent] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Save message to localStorage as a simple client-side persistence demo
    try {
      const existing = JSON.parse(localStorage.getItem('contact_messages') || '[]');
      existing.push({ ...form, at: new Date().toISOString() });
      localStorage.setItem('contact_messages', JSON.stringify(existing));
    } catch (e: any) {
      console.warn('localStorage failed', e.message);
    }
    setSent(true);
    setForm({ name: '', email: '', message: '' });
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="py-20 px-6">
      <div className="max-w-2xl mx-auto text-center">
        <p className="text-brand font-mono text-sm mb-2">04. What's Next?</p>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">Get In Touch</h2>
        <p className="text-slate-400 mb-10 leading-relaxed">
          I'm currently open to new opportunities and my inbox is always open. Whether you
          have a question or just want to say hi, I'll get back to you!
        </p>

        <form onSubmit={handleSubmit} className="space-y-4 text-left">
          <div className="grid sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              placeholder="Your name"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="bg-white/5 border border-white/10 focus:border-brand focus:outline-none rounded-lg px-4 py-3 text-white placeholder:text-slate-500"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="bg-white/5 border border-white/10 focus:border-brand focus:outline-none rounded-lg px-4 py-3 text-white placeholder:text-slate-500"
            />
          </div>
          <textarea
            required
            placeholder="Your message..."
            rows={5}
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            className="w-full bg-white/5 border border-white/10 focus:border-brand focus:outline-none rounded-lg px-4 py-3 text-white placeholder:text-slate-500 resize-none"
          />
          <button
            type="submit"
            className="w-full inline-flex items-center justify-center gap-2 bg-brand hover:bg-brand-dark text-white px-6 py-3 rounded-lg font-medium transition-colors"
          >
            {sent ? (
              <>
                <CheckCircle2 size={18} /> Message Sent!
              </>
            ) : (
              <>
                <Send size={18} /> Send Message
              </>
            )}
          </button>
        </form>

        <div className="mt-10 flex items-center justify-center gap-2 text-slate-400">
          <Mail size={18} />
          <a href="mailto:hello@example.com" className="hover:text-brand transition-colors">
            hello@example.com
          </a>
        </div>
      </div>
    </section>
  );
}
