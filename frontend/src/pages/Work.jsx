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

const ProjectCard = ({ title, category, desc, img }) => (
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
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-xl font-semibold text-white">{title}</h3>
        <span className="text-xs px-3 py-1 rounded-full bg-indigo-600/30 text-indigo-300">{category}</span>
      </div>
      <p className="text-white/70">{desc}</p>
    </div>
  </div>
);

const FilterPill = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`px-4 py-2 rounded-full text-sm duration-300 ${active ? 'bg-indigo-600 text-white' : 'bg-slate-800/50 text-white/70 hover:bg-slate-800'}`}
  >
    {label}
  </button>
);

const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [displayed, setDisplayed] = useState(6);

  const projects = [
    { id: 1, title: 'SaaS Dashboard', category: 'Web App', desc: 'Real-time analytics platform with glassmorphism UI', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop&auto=format' },
    { id: 2, title: 'E-Commerce Store', category: 'Web App', desc: 'Headless Shopify storefront with Next.js', img: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=800&h=600&fit=crop&auto=format' },
    { id: 3, title: 'AI Content Tool', category: 'AI/ML', desc: 'GPT-powered CMS with collaborative editing', img: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop&auto=format' },
    { id: 4, title: 'Mobile Banking', category: 'Mobile', desc: 'Secure fintech app with biometric auth', img: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=600&fit=crop&auto=format' },
    { id: 5, title: 'Brand Identity', category: 'Branding', desc: 'Complete visual identity for tech startup', img: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&h=600&fit=crop&auto=format' },
    { id: 6, title: 'Social Platform', category: 'Web App', desc: 'Community-driven platform with real-time chat', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop&auto=format' },
    { id: 7, title: 'Fitness Tracker', category: 'Mobile', desc: 'React Native app with wearable integration', img: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop&auto=format' },
    { id: 8, title: 'Restaurant Chain', category: 'Branding', desc: 'Menu design & digital signage system', img: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format' },
    { id: 9, title: 'Data Pipeline', category: 'AI/ML', desc: 'ETL pipeline for real-time analytics', img: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&h=600&fit=crop&auto=format' }
  ];

  const categories = ['All', 'Web App', 'Mobile', 'AI/ML', 'Branding'];
  const filtered = activeFilter === 'All' ? projects : projects.filter(p => p.category === activeFilter);

  return (
    <div className="min-h-screen bg-slate-900">
      <Header />
      <main className="py-12 md:py-24 lg:py-32">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-12">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Work</h1>
            <p className="text-white/70 max-w-2xl mx-auto">Explore a curated selection of projects spanning web, mobile, AI, and brand identity.</p>
          </div>

          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {categories.map(c => (
              <FilterPill key={c} label={c} active={activeFilter === c} onClick={() => setActiveFilter(c)} />
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-12">
            {filtered.slice(0, displayed).map(p => (
              <ProjectCard key={p.id} {...p} />
            ))}
          </div>

          {displayed < filtered.length && (
            <div className="text-center mt-12">
              <button
                onClick={() => setDisplayed(d => d + 3)}
                className="px-6 py-3 rounded-lg border border-white/50 text-white hover:bg-white/10 duration-300"
              >
                Load More
              </button>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Work;