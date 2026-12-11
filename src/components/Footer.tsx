import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const socials = [
    { name: 'X', href: '#' },
    { name: 'LinkedIn', href: '#' },
    { name: 'Instagram', href: '#' },
    { name: 'YouTube', href: '#' },
  ];

  const cols = [
    {
      title: 'Produit',
      items: ['Carte interactive', 'Publier une mission', 'Espace prestataire', 'Application PWA'],
    },
    {
      title: 'Entreprise',
      items: ['À propos', 'Tarifs & commission', 'Sécurité', 'Presse'],
    },
    {
      title: 'Support',
      items: ['Centre d’aide', 'Contact', 'Statut', 'RGPD'],
    },
  ];

  return (
    <footer className="relative border-t border-cyan-400/15 bg-[#050505] overflow-hidden">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(0,174,239,0.12),transparent_55%)]" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          <div className="lg:col-span-2">
            <a href="#top" className="inline-flex items-center gap-2 mb-4">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600">
                <span className="font-display text-black font-black text-sm">M€</span>
              </span>
              <span className="font-display text-xl font-bold text-white">
                MONE<span className="text-cyan-400">y</span>map
              </span>
            </a>
            <p className="text-zinc-400 text-sm leading-relaxed max-w-sm mb-6">
              La marketplace géolocalisée qui connecte missions du quotidien et
              prestataires de confiance, autour de chez vous.
            </p>
            <div className="flex flex-wrap gap-2">
              {socials.map((s) => (
                <motion.a
                  key={s.name}
                  href={s.href}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className="px-3 py-2 rounded-md text-xs font-semibold tracking-wide text-zinc-300 border border-white/10 bg-white/5 hover:border-cyan-400/50 hover:text-cyan-300 hover:shadow-[0_0_20px_rgba(0,174,239,0.25)] transition-colors"
                >
                  {s.name}
                </motion.a>
              ))}
            </div>
          </div>

          {cols.map((col) => (
            <div key={col.title}>
              <h4 className="font-display text-sm tracking-widest uppercase text-cyan-400 mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2.5">
                {col.items.map((item) => (
                  <li key={item}>
                    <a
                      href="#top"
                      className="text-sm text-zinc-400 hover:text-white transition-colors relative inline-block after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-cyan-400 hover:after:w-full after:transition-all"
                    >
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 sm:items-center sm:justify-between">
          <p className="text-xs text-zinc-500">
            © {new Date().getFullYear()} MONEymap — Tous droits réservés
          </p>
          <div className="flex flex-wrap gap-4 text-xs text-zinc-500">
            <a href="#top" className="hover:text-cyan-300 transition-colors">
              Mentions légales
            </a>
            <a href="#top" className="hover:text-cyan-300 transition-colors">
              Confidentialité
            </a>
            <a href="#top" className="hover:text-cyan-300 transition-colors">
              CGU
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
