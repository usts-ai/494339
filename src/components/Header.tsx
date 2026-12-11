import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const links = [
  { label: 'Carte', href: '#carte' },
  { label: 'Missions', href: '#missions' },
  { label: 'Comment ça marche', href: '#fonctionnement' },
  { label: 'Prestataires', href: '#prestataires' },
];

const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/85 backdrop-blur-xl border-b border-cyan-400/20 shadow-[0_0_40px_rgba(0,174,239,0.12)]'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#top" className="flex items-center gap-2 group">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 shadow-[0_0_20px_rgba(0,174,239,0.5)] group-hover:shadow-[0_0_30px_rgba(0,174,239,0.8)] transition-shadow">
              <span className="font-display text-black font-black text-sm tracking-tighter">M€</span>
            </span>
            <span className="font-display text-xl md:text-2xl font-bold tracking-tight text-white">
              MONE<span className="text-cyan-400">y</span>map
            </span>
          </a>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative px-4 py-2 text-sm font-medium text-zinc-300 hover:text-white transition-colors group"
              >
                {link.label}
                <span className="absolute left-4 right-4 bottom-1 h-px scale-x-0 origin-left bg-gradient-to-r from-cyan-400 to-transparent transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <button
              type="button"
              className="px-4 py-2 text-sm font-semibold text-zinc-200 hover:text-cyan-300 transition-colors"
            >
              Connexion
            </button>
            <button
              type="button"
              className="relative overflow-hidden px-5 py-2.5 rounded-lg text-sm font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-500 hover:from-cyan-300 hover:to-blue-400 transition-all shadow-[0_0_24px_rgba(0,174,239,0.35)] hover:shadow-[0_0_36px_rgba(0,174,239,0.55)]"
            >
              Publier une mission
            </button>
          </div>

          <button
            type="button"
            aria-label="Menu"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden flex flex-col gap-1.5 p-2 rounded-md border border-white/10 bg-white/5"
          >
            <span
              className={`block h-0.5 w-6 bg-cyan-400 transition-transform ${
                open ? 'translate-y-2 rotate-45' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-cyan-400 transition-opacity ${
                open ? 'opacity-0' : ''
              }`}
            />
            <span
              className={`block h-0.5 w-6 bg-cyan-400 transition-transform ${
                open ? '-translate-y-2 -rotate-45' : ''
              }`}
            />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="lg:hidden overflow-hidden border-t border-cyan-400/10 bg-black/95 backdrop-blur-xl"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {links.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-3 rounded-lg text-zinc-200 hover:bg-cyan-400/10 hover:text-cyan-300 transition-colors font-medium"
                >
                  {link.label}
                </a>
              ))}
              <div className="mt-3 flex flex-col gap-2">
                <button
                  type="button"
                  className="w-full py-3 rounded-lg border border-white/15 text-zinc-200 font-semibold"
                >
                  Connexion
                </button>
                <button
                  type="button"
                  className="w-full py-3 rounded-lg font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-500"
                >
                  Publier une mission
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
};

export default Header;
