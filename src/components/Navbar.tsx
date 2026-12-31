import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useApp } from '../context/AppContext';

const SECTION_IDS = ['inicio', 'projetos', 'experiencia', 'tecnologias', 'contato'];

export default function Navbar() {
  const { language, setLanguage, theme, setTheme, t } = useApp();
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const scrollRafRef = useRef<number | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  const navLinks = [
    { name: t('nav.inicio'), id: 'inicio' },
    { name: t('nav.projetos'), id: 'projetos' },
    { name: t('nav.experiencia'), id: 'experiencia' },
    { name: t('nav.tecnologias'), id: 'tecnologias' },
    { name: t('nav.contato'), id: 'contato' },
  ];

  // Scrollspy determinístico: vale a última seção cujo topo já passou da
  // linha de leitura (abaixo do cabeçalho). Sem depender de proporção
  // visível, que fazia seção curta vencer seção longa.
  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const update = () => {
      scrollRafRef.current = null;
      const navHeight = document.getElementById('main-navbar')?.offsetHeight ?? 65;
      const readingLine = window.scrollY + navHeight + Math.min(160, window.innerHeight * 0.25);
      let current = 'inicio';
      for (const id of SECTION_IDS) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= readingLine) current = id;
      }
      // Fim da página: se o rodapé já apareceu, a seção é Contato.
      const doc = document.documentElement;
      if (window.innerHeight + window.scrollY >= doc.scrollHeight - 4) {
        current = 'contato';
      }
      setActiveSection((prev) => (prev === current ? prev : current));
    };

    const schedule = () => {
      if (scrollRafRef.current === null) {
        scrollRafRef.current = requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (scrollRafRef.current !== null) cancelAnimationFrame(scrollRafRef.current);
    };
  }, [location.pathname]);

  const isInitialMountRef = React.useRef(true);
  useEffect(() => {
    if (isInitialMountRef.current) {
      isInitialMountRef.current = false;
      return;
    }
    if (location.pathname === '/' && location.hash) {
      const targetId = location.hash.replace('#', '');
      if (targetId === 'inicio') {
        window.scrollTo({ top: 0, left: 0, behavior: 'smooth' });
        return;
      }
      const element = document.getElementById(targetId);
      if (element) {
        const navOffset = (document.getElementById('main-navbar')?.offsetHeight ?? 65) + 16;
        const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - navOffset;
        window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      }
    }
  }, [location.pathname, location.hash]);

  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) setIsOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const scrollToSection = (targetId: string, e?: React.MouseEvent) => {
    if (e) e.preventDefault();
    setIsOpen(false);
    if (location.pathname !== '/') {
      navigate(`/#${targetId}`);
      return;
    }
    if (targetId === 'inicio') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.history.pushState(null, '', '#inicio');
      return;
    }
    const element = document.getElementById(targetId);
    if (element) {
      const navOffset = (document.getElementById('main-navbar')?.offsetHeight ?? 65) + 16;
      const offsetPosition = element.getBoundingClientRect().top + window.pageYOffset - navOffset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
      window.history.pushState(null, '', `#${targetId}`);
    }
  };

  const isDark = theme === 'dark';
  const themeLabel = isDark
    ? language === 'en' ? 'Switch to light theme' : 'Mudar para tema claro'
    : language === 'en' ? 'Switch to dark theme' : 'Mudar para tema escuro';

  const themeToggle = (
    <button
      type="button"
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      aria-label={themeLabel}
      title={themeLabel}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-theme-border bg-theme-surface text-theme-text transition-colors hover:border-theme-muted cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-theme-text"
    >
      {isDark ? <Sun aria-hidden="true" className="h-5 w-5" /> : <Moon aria-hidden="true" className="h-5 w-5" />}
    </button>
  );

  const languageToggle = (
    <div className="flex items-center text-[13px] font-semibold text-theme-dim">
      <button
        type="button"
        onClick={() => setLanguage('pt')}
        aria-label="Português"
        className={`flex min-h-11 items-center px-2 transition-colors cursor-pointer ${
          language === 'pt' ? 'text-theme-text underline underline-offset-4' : 'text-theme-muted hover:text-theme-text'
        }`}
      >
        PT
      </button>
      <span aria-hidden="true" className="text-theme-border">/</span>
      <button
        type="button"
        onClick={() => setLanguage('en')}
        aria-label="English"
        className={`flex min-h-11 items-center px-2 transition-colors cursor-pointer ${
          language === 'en' ? 'text-theme-text underline underline-offset-4' : 'text-theme-muted hover:text-theme-text'
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <nav
      id="main-navbar"
      className="fixed top-0 left-0 right-0 z-50 border-b border-theme-border bg-theme-bg"
    >
      {/* Mesma largura do conteúdo da página: o menu não vaza para a direita */}
      <div className="px-[clamp(24px,6vw,48px)]"><div className="portfolio-container flex min-h-[65px] items-center justify-between gap-3 sm:min-h-[73px]">
        <div className="hidden md:flex items-center gap-5 ml-auto">
          <ul className="flex items-center gap-5 text-[13px] font-normal">
            {navLinks.map((link) => {
              const isActive = location.pathname === '/' && activeSection === link.id;
              return (
                <li key={link.id}>
                  <a
                    href={`/#${link.id}`}
                    onClick={(e) => scrollToSection(link.id, e)}
                    aria-current={isActive ? 'true' : undefined}
                    data-nav-link={link.id}
                    data-active={isActive ? 'true' : 'false'}
                    className={`relative flex min-h-11 items-center transition-colors duration-150 cursor-pointer ${
                      isActive ? 'text-theme-text font-semibold' : 'text-theme-dim hover:text-theme-text'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span aria-hidden="true" className="absolute bottom-2 left-0 right-0 h-[2px] bg-theme-text pointer-events-none" />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
          <div aria-hidden="true" className="h-4 w-px bg-theme-border" />
          {languageToggle}
          {themeToggle}
        </div>

        <div className="flex items-center gap-2 md:hidden ml-auto">
          {themeToggle}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="flex h-11 w-11 items-center justify-center text-theme-text cursor-pointer"
            aria-label={isOpen ? (language === 'en' ? 'Close menu' : 'Fechar menu') : (language === 'en' ? 'Open menu' : 'Abrir menu')}
            aria-expanded={isOpen}
          >
            {isOpen ? <X aria-hidden="true" className="h-6 w-6" /> : <Menu aria-hidden="true" className="h-6 w-6" />}
          </button>
        </div>
      </div></div>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 top-[65px] z-40 md:hidden flex flex-col justify-start">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 top-[65px] bg-black/60 -z-10"
              aria-hidden="true"
            />
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="w-full bg-theme-bg border-b border-theme-border shadow-2xl p-6 flex flex-col justify-between max-h-[calc(100vh-65px)] overflow-y-auto"
            >
              <div className="space-y-4">
                <span className="block text-xs font-semibold uppercase tracking-widest text-theme-muted mb-2">
                  {language === 'pt' ? 'Navegação' : 'Navigation'}
                </span>
                <ul className="flex flex-col divide-y divide-theme-border-subtle">
                  {navLinks.map((link) => {
                    const isActive = location.pathname === '/' && activeSection === link.id;
                    return (
                      <li key={link.id}>
                        <a
                          href={`/#${link.id}`}
                          onClick={(e) => scrollToSection(link.id, e)}
                          aria-current={isActive ? 'true' : undefined}
                          className="flex min-h-11 w-full items-center justify-between py-2 text-left cursor-pointer"
                        >
                          <span className={`text-base tracking-tight ${isActive ? 'text-theme-text font-semibold' : 'text-theme-dim'}`}>
                            {link.name}
                          </span>
                          {isActive && <span aria-hidden="true" className="h-0.5 w-6 bg-theme-text" />}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-theme-border pt-4">
                <span className="text-sm text-theme-dim">{language === 'pt' ? 'Idioma' : 'Language'}</span>
                {languageToggle}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </nav>
  );
}
