import { useEffect, useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const links = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Expertise', id: 'expertise' },
  { label: 'Projects', id: 'projects' },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    links.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${
        scrolled
          ? 'border-[#1E3A5F]/70 bg-[#060B14]/88 shadow-[0_12px_40px_rgba(0,0,0,0.22)] backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="section-shell flex h-[74px] items-center justify-between" aria-label="Main navigation">
        <a href="#home" onClick={closeMenu} className="group flex items-center gap-3" aria-label="Atif Jahangir home">
          <span className="grid h-10 w-10 place-items-center rounded-xl border border-cyan-300/30 bg-linear-to-br from-cyan-400/20 to-blue-500/20 text-sm font-black text-cyan-200 shadow-[0_0_24px_rgba(34,211,238,0.14)] transition group-hover:scale-105 group-hover:border-cyan-300/70">
            AJ
          </span>
          <span className="hidden text-sm font-bold tracking-wide text-slate-100 sm:block">Atif Jahangir</span>
        </a>

        <div className="hidden items-center gap-1 lg:flex">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              className={`rounded-lg px-4 py-2 text-sm font-semibold transition ${
                activeSection === id
                  ? 'bg-cyan-300/10 text-cyan-200'
                  : 'text-slate-400 hover:bg-white/4 hover:text-white'
              }`}
            >
              {label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 rounded-xl bg-linear-to-r from-cyan-400 to-blue-500 px-4 py-2.5 text-sm font-extrabold text-[#06111E] shadow-[0_8px_26px_rgba(34,211,238,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_34px_rgba(59,130,246,0.28)] sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight size={16} strokeWidth={2.5} />
          </a>

          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-xl border border-[#1E3A5F] bg-[#0B1220]/80 text-slate-100 lg:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((current) => !current)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-[#1E3A5F]/60 bg-[#07101C]/96 backdrop-blur-xl transition-all duration-300 lg:hidden ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 border-transparent opacity-0'
        }`}
      >
        <div className="section-shell flex flex-col gap-1 py-4">
          {links.map(({ label, id }) => (
            <a
              key={id}
              href={`#${id}`}
              onClick={closeMenu}
              className={`rounded-xl px-4 py-3 text-sm font-semibold ${
                activeSection === id ? 'bg-cyan-300/10 text-cyan-200' : 'text-slate-300'
              }`}
            >
              {label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
