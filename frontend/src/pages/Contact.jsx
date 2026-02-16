import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  React.useEffect(() => {
    const handle = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handle);
    return () => window.removeEventListener('scroll', handle);
  }, []);
  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/80 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
      <div className="container mx-auto px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="text-2xl font-bold text-white">Portfolio</div>
        <nav className="hidden md:flex items-center gap-6 text-white/90">
          <Link to="/" className="hover:text-white duration-300">Home</Link>
          <Link to="/work" className="hover:text-white duration-300">Work</Link>
          <Link to="/about" className="hover:text-white duration-300">About</Link>
          <Link to="/contact" className="hover:text-white duration-300">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => (
  <footer className="bg-slate-900 text-white py-12">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <p className="text-white/70">© {new Date().getFullYear()} Portfolio. All rights reserved.</p>
    </div>
  </footer>
);

const ContactCard = ({ icon, title, value, href }) => (
  <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6 text-center">
    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-indigo-600/30 flex items-center justify-center">
      <Icon name={icon} className="w-6 h-6 text-indigo-400" />
    </div>
    <h3 className="text-white font-semibold mb-2">{title}</h3>
    <a href={href} className="text-white/70 hover:text-indigo-300 duration-300">{value}</a>
  </div>
);

const SocialLink = ({ href, icon }) => (
  <a
    href={href}
    target="_blank"
    rel="noopener noreferrer"
    className="w-12 h-12 rounded-full bg-slate-800/50 border border-white/10 flex items-center justify-center text-white hover:bg-indigo-600 hover:border-indigo-600 duration-300"
  >
    <Icon name={icon} className="w-5 h-5" />
  </a>
);

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', type: '', budget: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });
  const handleSubmit = e => {
    e.preventDefault();
    // TODO: connect API endpoint
    console.log(form);
    setSent(true);
    setTimeout(() => setSent(false), 3000);
    setForm({ name: '', email: '', type: '', budget: '', message: '' });
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Let’s Build Something Amazing</h1>
            <p className="text-white/70">Have a project in mind? I’d love to hear about it. Reach out and let’s turn your ideas into reality.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto">
            <div>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-white/70 mb-2">Name</label>
                  <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-indigo-400 duration-300"
                    placeholder="Jane Doe"
                  />
                </div>
                <div>
                  <label className="block text-white/70 mb-2">Email</label>
                  <input
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-indigo-400 duration-300"
                    placeholder="jane@example.com"
                  />
                </div>
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-white/70 mb-2">Project Type</label>
                    <select
                      name="type"
                      value={form.type}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white focus:outline-none focus:border-indigo-400 duration-300"
                    >
                      <option value="">Select</option>
                      <option value="web">Web App</option>
                      <option value="mobile">Mobile App</option>
                      <option value="design">Design</option>
                      <option value="consulting">Consulting</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-white/70 mb-2">Budget</label>
                    <select
                      name="budget"
                      value={form.budget}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white focus:outline-none focus:border-indigo-400 duration-300"
                    >
                      <option value="">Select</option>
                      <option value="5-10k">$5k – $10k</option>
                      <option value="10-25k">$10k – $25k</option>
                      <option value="25-50k">$25k – $50k</option>
                      <option value="50k+">$50k+</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-white/70 mb-2">Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full px-4 py-3 rounded-lg bg-slate-800/50 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-indigo-400 duration-300"
                    placeholder="Tell me about your project..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 duration-300"
                >
                  {sent ? 'Sent! Talk soon ✨' : 'Send Message'}
                </button>
              </form>
            </div>

            <div className="space-y-8">
              <ContactCard icon="Mail" title="Email" value="hello@alexrivera.com" href="mailto:hello@alexrivera.com" />
              <ContactCard icon="Phone" title="Phone" value="+1 (555) 123-4567" href="tel:+15551234567" />
              <ContactCard icon="MapPin" title="Location" value="San Francisco, CA" href="https://maps.google.com/?q=San Francisco, CA" />

              <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                <h3 className="text-white font-semibold mb-4">Follow Me</h3>
                <div className="flex gap-4">
                  <SocialLink href="https://twitter.com" icon="Twitter" />
                  <SocialLink href="https://github.com" icon="Github" />
                  <SocialLink href="https://linkedin.com" icon="Linkedin" />
                  <SocialLink href="https://dribbble.com" icon="Dribbble" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-indigo-600 to-purple-600 rounded-2xl p-6 text-white">
                <h3 className="font-semibold mb-2">Response Time</h3>
                <p className="text-sm opacity-90">I usually reply within 24 hours. Looking forward to chatting!</p>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;