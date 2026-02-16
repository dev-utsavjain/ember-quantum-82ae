import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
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

const GalleryItem = ({ src, alt, onClick }) => (
  <div onClick={onClick} className="cursor-pointer rounded-2xl overflow-hidden border border-white/10 hover:border-indigo-400/50 duration-300 group">
    <img
      src={src}
      alt={alt}
      className="w-full h-full object-cover group-hover:scale-105 duration-500"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/800x600/1a1a2e/eaeaea?text=Image';
      }}
    />
  </div>
);

const Lightbox = ({ src, alt, onClose }) => (
  <div className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4" onClick={onClose}>
    <img
      src={src}
      alt={alt}
      className="max-w-full max-h-full rounded-2xl shadow-2xl"
      onError={(e) => {
        e.target.onerror = null;
        e.target.src = 'https://placehold.co/1200x800/1a1a2e/eaeaea?text=Image';
      }}
    />
    <button onClick={onClose} className="absolute top-6 right-6 text-white bg-slate-800/50 backdrop-blur-lg rounded-full p-3 hover:bg-slate-700 duration-300">
      <Icon name="X" className="w-6 h-6" />
    </button>
  </div>
);

const TechBadge = ({ tech }) => (
  <span className="px-3 py-1 rounded-full bg-indigo-600/30 text-indigo-300 text-sm">{tech}</span>
);

const ProjectDetail = () => {
  const { slug } = useParams();
  const [lightbox, setLightbox] = useState(null);

  const project = {
    title: 'SaaS Analytics Dashboard',
    client: 'Acme Corp',
    date: 'March 2024',
    role: 'Full-Stack Lead',
    desc: 'A real-time analytics platform featuring glassmorphism UI, live data visualization, and collaborative workspace. The platform enables teams to monitor KPIs, generate reports, and share insights seamlessly.',
    hero: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1920&h=1080&fit=crop&auto=format',
    gallery: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1553877522-432069d0e42d?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?w=1200&h=800&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1520333789099-9e134cdb0c96?w=1200&h=800&fit=crop&auto=format'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'D3.js', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Docker'],
    nextProject: { title: 'E-Commerce Store', slug: 'ecommerce-store' }
  };

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main>
        <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center overflow-hidden">
          <img
            src={project.hero}
            alt={project.title}
            className="absolute inset-0 w-full h-full object-cover opacity-40"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://placehold.co/1920x1080/1a1a2e/eaeaea?text=Hero';
            }}
          />
          <div className="relative z-10 container mx-auto px-4 md:px-6 text-center">
            <h1 className="text-4xl md:text-7xl font-bold text-white mb-4">{project.title}</h1>
            <p className="text-white/80 max-w-2xl mx-auto">{project.desc}</p>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6 grid md:grid-cols-3 gap-12">
            <div className="md:col-span-2">
              <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">Overview</h2>
              <p className="text-white/80 max-w-prose mb-8">{project.desc}</p>
              <div className="grid sm:grid-cols-3 gap-6">
                <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                  <div className="text-white/50 text-sm mb-1">Client</div>
                  <div className="text-white font-semibold">{project.client}</div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                  <div className="text-white/50 text-sm mb-1">Date</div>
                  <div className="text-white font-semibold">{project.date}</div>
                </div>
                <div className="bg-slate-800/50 backdrop-blur-lg border border-white/10 rounded-2xl p-6">
                  <div className="text-white/50 text-sm mb-1">Role</div>
                  <div className="text-white font-semibold">{project.role}</div>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-xl font-semibold text-white mb-4">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map(t => <TechBadge key={t} tech={t} />)}
              </div>
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32 bg-gradient-to-br from-indigo-950 to-slate-900">
          <div className="container mx-auto px-4 md:px-6">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-12 text-center">Gallery</h2>
            <div className="grid md:grid-cols-2 gap-6 md:gap-12">
              {project.gallery.map((src, i) => (
                <GalleryItem key={i} src={src} alt={`${project.title} screenshot ${i + 1}`} onClick={() => setLightbox(src)} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-12 md:py-24 lg:py-32">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <h2 className="text-2xl md:text-4xl font-bold text-white mb-6">Next Project</h2>
            <Link to={`/work/${project.nextProject.slug}`} className="inline-flex items-center gap-2 text-xl text-indigo-400 hover:text-indigo-300 duration-300">
              {project.nextProject.title}
              <Icon name="ArrowRight" className="w-5 h-5" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
      {lightbox && <Lightbox src={lightbox} alt="Project image" onClose={() => setLightbox(null)} />}
    </div>
  );
};

export default ProjectDetail;