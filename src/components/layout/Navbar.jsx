import React, { useEffect, useRef, useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import profile from '../../data/profile';

const sections = {
  home: 'About',
  news: 'News',
  publications: 'Publications',
  experience: 'Experience',
  awards: 'Awards'
};

const Navbar = () => {
  const [active, setActive] = useState('home');
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(document.documentElement.dataset.theme === 'dark');
  const menuButton = useRef(null);

  useEffect(() => {
    const targets = Object.keys(sections).map(id => document.getElementById(id));
    const updateSection = () => {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
      const current = targets.filter(target => target.getBoundingClientRect().top <= 130).pop();
      setActive(atEnd ? 'awards' : current?.id || 'home');
    };
    const target = targets.find(section => `#${section.id}` === window.location.hash);
    target?.scrollIntoView({ behavior: 'instant' });
    updateSection();
    window.addEventListener('scroll', updateSection, { passive: true });
    window.addEventListener('resize', updateSection);
    return () => {
      window.removeEventListener('scroll', updateSection);
      window.removeEventListener('resize', updateSection);
    };
  }, []);

  const toggleTheme = () => {
    const theme = dark ? 'light' : 'dark';
    document.documentElement.dataset.theme = theme;
    setDark(!dark);
    try {
      localStorage.setItem('theme', theme);
    } catch {}
  };

  return (
    <header
      className="masthead"
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false);
      }}
      onKeyDown={event => {
        if (open && event.key === 'Escape') {
          setOpen(false);
          menuButton.current.focus();
        }
      }}
    >
      <div className="page-width flex items-center">
        <a className="identity" href="#home" onClick={() => setOpen(false)}>
          {profile.name}’s Academic Homepage
        </a>
        <button
          type="button" ref={menuButton} className="icon-button menu-toggle"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open} aria-controls="navigation" onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          {Object.entries(sections).map(([id, label]) => (
            <a
              key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
              onClick={() => setOpen(false)}
            >
              {label}
            </a>
          ))}
        </nav>
        <button
          type="button" className="icon-button theme-toggle" onClick={toggleTheme}
          aria-label={`Switch to ${dark ? 'light' : 'dark'} mode`}
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>
      </div>
    </header>
  );
};

export default Navbar;
