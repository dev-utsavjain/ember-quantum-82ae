import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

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
          <Link to="/projects" className="hover:text-white duration-300">Projects</Link>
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

const Hero = () => {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    setVisible(true);
  }, []);
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1920&h=1080&fit=crop&auto=format"
          alt="Abstract tech background"
          className="w-full h-full object-cover opacity-30"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Image';
          }}
        />
      </div>
      <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
        <h1 className={`text-5xl md:text-8xl font-bold text-white mb-6 transition-all duration-1000 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          Full-Stack Alchemist
        </h1>
        <p className={`text-xl md:text-2xl text-white/80 max-w-2xl mx-auto transition-all duration-1000 delay-200 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          I craft pixel-perfect interfaces and scalable backends that feel like magic.
        </p>
        <div className={`mt-10 flex gap-4 justify-center transition-all duration-1000 delay-400 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}>
          <Link to="/projects" className="px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 duration-300">View Projects</Link>
          <Link to="/contact" className="px-6 py-3 rounded-lg border border-white/50 text-white hover:bg-white/10 duration-300">Get in Touch</Link>
        </div>
      </div>
    </section>
  );
};

const ProjectCard = ({ title, desc, tags, img }) => (
  <div className="group relative rounded-2xl overflow-hidden bg-slate-800/50 backdrop-blur-lg border border-white/10 hover:border-indigo-400/50 duration-300">
    <img
      src={img}
      alt={title}
      className="w-full h-56 object-cover group-hover:scale-105 duration-500"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Project';
      }}
    />
    <div className="p-6">
      <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
      <p className="text-white/70 mb-4">{desc}</p>
      <div className="flex flex-wrap gap-2">
        {tags.map(t => (
          <span key={t} className="text-xs px-3 py-1 rounded-full bg-indigo-600/30 text-indigo-300">{t}</span>
        ))}
      </div>
    </div>
  </div>
);

const FeaturedProjects = () => {
  const projects = [
    { title: 'SaaS Dashboard', desc: 'Real-time analytics platform with glassmorphism UI', tags: ['React', 'Node', 'PostgreSQL'], img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format' },
    { title: 'E-Commerce App', desc: 'Headless Shopify storefront with Next.js', tags: ['Next.js', 'GraphQL', 'Tailwind'], img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop&auto=format' },
    { title: 'AI Content Tool', desc: 'GPT-powered CMS with collaborative editing', tags: ['React', 'OpenAI', 'MongoDB'], img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&auto=format' }
  ];
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Featured Projects</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
          {projects.map(p => <ProjectCard key={p.title} {...p} />)}
        </div>
      </div>
    </section>
  );
};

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

const SkillsShowcase = () => {
  const skills = [
    { skill: 'React & Next.js', level: 95 },
    { skill: 'Node.js & Express', level: 90 },
    { skill: 'TypeScript', level: 92 },
    { skill: 'PostgreSQL & Prisma', level: 85 },
    { skill: 'Tailwind & Framer Motion', level: 93 },
    { skill: 'AWS & Docker', level: 80 }
  ];
  return (
    <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-indigo-950 to-slate-900">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-12 text-center">Skills & Tools</h2>
        <div className="max-w-3xl mx-auto grid md:grid-cols-2 gap-6">
          {skills.map(s => <SkillBar key={s.skill} {...s} />)}
        </div>
      </div>
    </section>
  );
};

const AboutPreview = () => (
  <section className="py-12 md:py-24 lg:py-32 bg-slate-900">
    <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-2 gap-12 items-center">
      <div className="rounded-2xl overflow-hidden border border-white/10">
        <img
          src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&h=600&fit=crop&auto=format"
          alt="Team collaboration"
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=About';
          }}
        />
      </div>
      <div>
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">About Me</h2>
        <p className="text-white/80 max-w-prose mb-6">
          I’m a senior full-stack engineer obsessed with crafting fluid, intuitive digital experiences. From zero-to-one prototypes to planet-scale systems, I bring design DNA precision and engineering rigor to every pixel and query.
        </p>
        <Link to="/about" className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-indigo-600 text-white hover:bg-indigo-500 duration-300">
          Read Full Story
          <Icon name="ArrowRight" className="w-4 h-4" />
        </Link>
      </div>
    </div>
  </section>
);

const ContactCTA = () => (
  <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-r from-indigo-600 to-purple-600">
    <div className="container mx-auto px-4 md:px-6 text-center">
      <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Let’s Build Something Amazing</h2>
      <p className="text-white/90 max-w-2xl mx-auto mb-10">
        Have a project in mind? I’m always open to discussing new opportunities and collaborations.
      </p>
      <Link to="/contact" className="inline-flex items-center gap-2 px-8 py-4 rounded-lg bg-white text-indigo-600 hover:scale-105 duration-300">
        Get In Touch
        <Icon name="Mail" className="w-5 h-5" />
      </Link>
    </div>
  </section>
);

const Home = () => (
  <div className="min-h-screen bg-slate-900">
    <Header />
    <main>
      <Hero />
      <FeaturedProjects />
      <SkillsShowcase />
      <AboutPreview />
      <ContactCTA />
    </main>
    <Footer />
  </div>
);

export default Home;