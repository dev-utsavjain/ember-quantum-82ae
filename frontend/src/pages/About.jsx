import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import * as Icons from 'lucide-react';

const Icon = ({ name, ...props }) => {
  const LucideIcon = Icons?.[name] || Icons.HelpCircle;
  return <LucideIcon {...props} />;
};

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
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

const SkillBar = ({ skill, level }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    setTimeout(() => setWidth(level), 200);
  }, [level]);
  return (
    <div>
      <div className="flex justify-between text-white/90 mb-2">
        <span>{skill}</span>
        <span>{level}%</span>
      </div>
      <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full duration-1000"
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

const TimelineItem = ({ year, title, company, desc }) => (
  <div className="relative pl-8 pb-10 border-l-2 border-indigo-600">
    <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-indigo-600" />
    <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
      <div className="text-indigo-400 text-sm mb-1">{year}</div>
      <h3 className="text-xl font-semibold text-white mb-1">{title}</h3>
      <div className="text-white/70 mb-2">{company}</div>
      <p className="text-white/60">{desc}</p>
    </div>
  </div>
);

const ClientLogo = ({ src, alt }) => (
  <div className="grayscale hover:grayscale-0 duration-300 flex items-center justify-center rounded-2xl bg-slate-800/30 border border-white/10 p-6">
    <img
      src={src}
      alt={alt}
      className="h-10 object-contain"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/200x80/1a1a2e/eaeaea?text=Logo';
      }}
    />
  </div>
);

const About = () => {
  const skills = {
    Frontend: [
      { skill: 'React & Next.js', level: 95 },
      { skill: 'TypeScript', level: 92 },
      { skill: 'Tailwind CSS', level: 93 },
      { skill: 'Framer Motion', level: 88 }
    ],
    Backend: [
      { skill: 'Node.js & Express', level: 90 },
      { skill: 'PostgreSQL', level: 85 },
      { skill: 'GraphQL', level: 82 },
      { skill: 'Redis', level: 80 }
    ],
    DevOps: [
      { skill: 'AWS', level: 80 },
      { skill: 'Docker', level: 78 },
      { skill: 'CI/CD', level: 75 },
      { skill: 'Terraform', level: 70 }
    ]
  };

  const timeline = [
    { year: '2024', title: 'Senior Full-Stack Engineer', company: 'Freelance / Studio', desc: 'Crafting premium digital experiences for startups and agencies worldwide.' },
    { year: '2021', title: 'Lead Developer', company: 'TechCorp Inc.', desc: 'Led a team of 8 engineers shipping 3 major SaaS products.' },
    { year: '2019', title: 'Full-Stack Developer', company: 'Digital Agency', desc: 'Built e-commerce and marketing platforms for Fortune 500 clients.' },
    { year: '2017', title: 'Frontend Developer', company: 'Creative Studio', desc: 'Specialized in React and animation-heavy landing pages.' }
  ];

  const clients = [
    'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?w=200&h=80&fit=pad&auto=format',
    'https://images.unsplash.com/photo-1614680376573-df3480f0c6ff?w=200&h=80&fit=pad&auto=format',
    'https://images.unsplash.com/photo-1587560699334-cc4ff634909a?w=200&h=80&fit=pad&auto=format',
    'https://images.unsplash.com/photo-1620288627223-53302f4e8c74?w=200&h=80&fit=pad&auto=format',
    'https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=200&h=80&fit=pad&auto=format',
    'https://images.unsplash.com/photo-1553877522-432069d0e42d?w=200&h=80&fit=pad&auto=format'
  ];

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <section className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-3xl md:text-5xl font-bold text-white mb-6">Hi, I’m Alex Rivera</h1>
              <p className="text-white/80 max-w-prose mb-6">
                A full-stack alchemist turning complex problems into elegant, human-centered digital experiences. I’ve spent 10+ years crafting interfaces that feel alive and backends that scale effortlessly.
              </p>
              <p className="text-white/80 max-w-prose mb-8">
                When I’m not coding, you’ll find me mentoring startups, speaking at conferences, or experimenting with creative coding generative art.
              </p>
              <a
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 duration-300"
              >
                <Icon name="Download" className="w-5 h-5" />
                Download Resume
              </a>
            </div>
            <div className="rounded-2xl overflow-hidden border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=800&fit=crop&auto=format"
                alt="Alex Rivera"
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'https://placehold.co/800x800/1a1a2e/eaeaea?text=Photo';
                }}
              />
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-indigo-950 to-slate-900">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Skills & Expertise</h2>
            <div className="grid md:grid-cols-3 gap-12">
              {Object.entries(skills).map(([category, list]) => (
                <div key={category}>
                  <h3 className="text-xl font-semibold text-white mb-6">{category}</h3>
                  <div className="space-y-4">
                    {list.map(s => <SkillBar key={s.skill} {...s} />)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Experience</h2>
            <div className="max-w-3xl mx-auto">
              {timeline.map(t => <TimelineItem key={t.year} {...t} />)}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-slate-900">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Trusted by Teams at</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
              {clients.map((src, i) => <ClientLogo key={i} src={src} alt={`Client ${i + 1}`} />)}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default About;