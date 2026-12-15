import { useEffect, useState } from 'react';
import { GraduationCap, Calendar, Menu, X } from 'lucide-react';
import { siteConfig, navLinks, getWhatsAppUrl } from '../data/content';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = navLinks.map((l) => l.href.slice(1));
      let current = '';
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 140) {
          current = `#${id}`;
        }
      }
      setActive(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => setOpen(false);

  return (
    <header className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-inner">
        <a href="#top" className="logo" onClick={handleNavClick}>
          <span className="logo-icon" aria-hidden="true">
            <GraduationCap size={20} strokeWidth={2.4} />
          </span>
          {siteConfig.brandName}
        </a>

        <nav className={`nav-links ${open ? 'open' : ''}`} aria-label="Main">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={active === link.href ? 'active' : ''}
              onClick={handleNavClick}
            >
              {link.label}
            </a>
          ))}
          <a
            className="btn btn-yellow nav-cta-mobile"
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            onClick={handleNavClick}
          >
            <Calendar size={18} strokeWidth={2.4} />
            Book a Lesson
          </a>
        </nav>

        <a
          className="btn btn-yellow nav-cta"
          href={getWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
        >
          <Calendar size={18} strokeWidth={2.4} />
          Book a Lesson
        </a>

        <button
          className="nav-toggle"
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  );
}
