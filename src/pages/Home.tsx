import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';
import MissionMap from '../components/MissionMap';
import MissionCard from '../components/MissionCard';
import {
  Mission,
  MissionStatus,
  STATUS_META,
  categories,
  missions as allMissions,
  stats,
} from '../data/missions';

const fadeUp = {
  hidden: { opacity: 0, y: 36 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
};

const steps = [
  {
    n: '01',
    title: 'Créez votre compte',
    text: 'Inscrivez-vous en tant que client ou prestataire en quelques secondes.',
  },
  {
    n: '02',
    title: 'Publiez ou explorez',
    text: 'Déposez une mission avec photos et prix, ou parcourez la carte autour de vous.',
  },
  {
    n: '03',
    title: 'Positionnez-vous',
    text: 'Les prestataires se positionnent, vous validez, la mission change de statut.',
  },
  {
    n: '04',
    title: 'Notez & recommencez',
    text: 'Après intervention, laissez un avis. La confiance fait grandir la map.',
  },
];

const providers = [
  {
    name: 'Yanis Électricité',
    specialty: 'Électricité',
    rating: 4.9,
    jobs: 128,
    image:
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'PlombExpress',
    specialty: 'Plomberie',
    rating: 4.8,
    jobs: 96,
    image:
      'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80',
  },
  {
    name: 'MoveFast Lyon',
    specialty: 'Déménagement',
    rating: 4.7,
    jobs: 74,
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80',
  },
];

const Home: React.FC = () => {
  const [category, setCategory] = useState('Tous');
  const [statusFilter, setStatusFilter] = useState<MissionStatus | 'tous'>('tous');
  const [selected, setSelected] = useState<Mission | null>(allMissions[0]);
  const [detailOpen, setDetailOpen] = useState(false);

  const filtered = useMemo(() => {
    return allMissions.filter((m) => {
      const catOk = category === 'Tous' || m.category === category;
      const stOk = statusFilter === 'tous' || m.status === statusFilter;
      return catOk && stOk;
    });
  }, [category, statusFilter]);

  const openMission = (mission: Mission) => {
    setSelected(mission);
    setDetailOpen(true);
  };

  return (
    <div id="top" className="min-h-screen bg-[#050505] text-white overflow-x-hidden">
      <Header />

      <section className="relative min-h-[100svh] flex items-end md:items-center pb-16 md:pb-0 pt-24">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=80"
            alt=""
            className="h-full w-full object-cover opacity-35 scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black via-black/75 to-[#050505]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,174,239,0.18),transparent_55%)]" />
          <div
            className="absolute inset-0 opacity-20 mix-blend-overlay"
            style={{
              backgroundImage:
                'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.35) 3px)',
            }}
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="show"
            className="max-w-3xl"
          >
            <motion.p
              variants={fadeUp}
              className="inline-flex items-center gap-2 mb-5 px-3 py-1.5 rounded-full border border-cyan-400/30 bg-cyan-400/10 text-cyan-300 text-xs font-semibold tracking-[0.2em] uppercase"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
              Marketplace géolocalisée
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="font-display text-4xl sm:text-5xl md:text-7xl font-black leading-[0.95] tracking-tight mb-6"
            >
              Les missions{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-300 via-blue-400 to-teal-300">
                près de vous
              </span>
              , en temps réel
            </motion.h1>
            <motion.p
              variants={fadeUp}
              className="text-base sm:text-lg text-zinc-300 max-w-xl mb-8 leading-relaxed"
            >
              MONEymap relie particuliers et prestataires sur une carte interactive.
              Plomberie, électricité, bricolage, dépannage — trouvez ou publiez une
              mission en un geste.
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-3">
              <a
                href="#carte"
                className="inline-flex justify-center items-center px-7 py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_40px_rgba(0,174,239,0.4)] hover:shadow-[0_0_55px_rgba(0,174,239,0.6)] transition-shadow"
              >
                Explorer la carte
              </a>
              <a
                href="#missions"
                className="inline-flex justify-center items-center px-7 py-3.5 rounded-xl font-semibold text-white border border-white/20 bg-white/5 hover:border-cyan-400/50 hover:bg-cyan-400/10 transition-colors"
              >
                Voir les missions
              </a>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="mt-12 md:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4"
          >
            {stats.map((s) => (
              <div
                key={s.label}
                className="rounded-xl border border-white/10 bg-black/50 backdrop-blur-md px-4 py-4 hover:border-cyan-400/40 transition-colors"
              >
                <p className="font-display text-2xl md:text-3xl font-bold text-white">
                  {s.value}
                  <span className="text-cyan-400 text-lg ml-0.5">{s.suffix}</span>
                </p>
                <p className="text-xs text-zinc-400 mt-1 uppercase tracking-wider">
                  {s.label}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="carte" className="relative py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mb-8 md:mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4"
          >
            <div>
              <p className="text-cyan-400 text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                Radar missions
              </p>
              <h2 className="font-display text-3xl md:text-5xl font-bold">
                Carte interactive
              </h2>
              <p className="text-zinc-400 mt-2 max-w-lg text-sm md:text-base">
                Code couleur tactique : vert disponible, bleu programmée, orange
                urgente, rouge très demandée.
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setStatusFilter('tous')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                  statusFilter === 'tous'
                    ? 'border-cyan-400 bg-cyan-400/15 text-cyan-300'
                    : 'border-white/10 text-zinc-400 hover:border-white/30'
                }`}
              >
                Tous statuts
              </button>
              {(Object.keys(STATUS_META) as MissionStatus[]).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setStatusFilter(key)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors ${
                    statusFilter === key
                      ? 'text-black border-transparent'
                      : 'border-white/10 text-zinc-400 hover:border-white/30'
                  }`}
                  style={
                    statusFilter === key
                      ? { backgroundColor: STATUS_META[key].color }
                      : undefined
                  }
                >
                  {STATUS_META[key].label}
                </button>
              ))}
            </div>
          </motion.div>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-5">
            <MissionMap
              missions={filtered}
              selectedId={selected?.id || null}
              onSelect={openMission}
            />
            <div className="flex flex-col gap-3 max-h-[420px] sm:max-h-[520px] lg:max-h-[640px] overflow-y-auto pr-1 custom-scroll">
              <AnimatePresence mode="popLayout">
                {filtered.map((mission) => (
                  <motion.div
                    key={mission.id}
                    layout
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                  >
                    <MissionCard
                      mission={mission}
                      active={selected?.id === mission.id}
                      onSelect={openMission}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              {filtered.length === 0 && (
                <div className="rounded-xl border border-white/10 bg-zinc-900/60 p-8 text-center text-zinc-400 text-sm">
                  Aucune mission pour ce filtre.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="missions" className="relative py-16 md:py-20 border-y border-white/5">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom,rgba(76,175,80,0.08),transparent_50%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-8">
            <div>
              <p className="text-cyan-400 text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                Flux live
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Missions du moment
              </h2>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
              {categories.map((c) => (
                <button
                  key={c}
                  type="button"
                  onClick={() => setCategory(c)}
                  className={`shrink-0 px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                    category === c
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-black shadow-[0_0_20px_rgba(0,174,239,0.35)]'
                      : 'bg-white/5 text-zinc-300 border border-white/10 hover:border-cyan-400/40'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <motion.div
            layout
            className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            <AnimatePresence mode="popLayout">
              {filtered.map((mission, i) => (
                <motion.div
                  key={mission.id}
                  layout
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <MissionCard
                    mission={mission}
                    active={selected?.id === mission.id}
                    onSelect={openMission}
                  />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      <section id="fonctionnement" className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <p className="text-cyan-400 text-xs font-semibold tracking-[0.25em] uppercase mb-2">
              Parcours
            </p>
            <h2 className="font-display text-3xl md:text-5xl font-bold mb-3">
              Comment ça marche
            </h2>
            <p className="text-zinc-400 max-w-2xl mx-auto text-sm md:text-base">
              Un flux simple, conçu pour mobile et desktop — de la publication à
              l’avis final.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {steps.map((step, i) => (
              <motion.div
                key={step.n}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="relative rounded-2xl border border-white/10 bg-gradient-to-b from-zinc-900/90 to-black p-6 overflow-hidden group"
              >
                <div className="absolute -right-4 -top-6 font-display text-7xl font-black text-white/[0.04] group-hover:text-cyan-400/10 transition-colors">
                  {step.n}
                </div>
                <p className="font-display text-cyan-400 text-sm font-bold mb-3">
                  {step.n}
                </p>
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-sm text-zinc-400 leading-relaxed">{step.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section id="prestataires" className="py-16 md:py-20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(126,31,162,0.12),transparent_45%)]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <p className="text-cyan-400 text-xs font-semibold tracking-[0.25em] uppercase mb-2">
                Top rated
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold">
                Prestataires en vue
              </h2>
            </div>
            <p className="text-sm text-zinc-400 max-w-md">
              Profils vérifiés, avis clients et historique de missions — la
              confiance au centre de la map.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-4 md:gap-6">
            {providers.map((p, i) => (
              <motion.div
                key={p.name}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                whileHover={{ scale: 1.02 }}
                className="rounded-2xl border border-white/10 bg-zinc-900/60 overflow-hidden group"
              >
                <div className="relative h-44 overflow-hidden">
                  <img
                    src={p.image}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                  <span className="absolute bottom-3 left-3 px-2 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider bg-cyan-400 text-black">
                    {p.specialty}
                  </span>
                </div>
                <div className="p-5">
                  <h3 className="font-semibold text-lg mb-1">{p.name}</h3>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-amber-300">★ {p.rating}</span>
                    <span className="text-zinc-400">{p.jobs} missions</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 md:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl overflow-hidden border border-cyan-400/25 p-8 md:p-14 text-center"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-blue-900/30 to-black" />
            <div className="absolute inset-0 opacity-40">
              <img
                src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1400&q=80"
                alt=""
                className="h-full w-full object-cover mix-blend-overlay"
              />
            </div>
            <div className="relative">
              <h2 className="font-display text-3xl md:text-5xl font-black mb-4">
                Prêt à entrer dans la map ?
              </h2>
              <p className="text-zinc-300 max-w-xl mx-auto mb-8 text-sm md:text-base">
                Publiez votre première mission ou rejoignez les prestataires qui
                scannent le radar chaque jour. Commission future de 5 %, architecture
                prête pour paiements et messagerie.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button
                  type="button"
                  className="px-7 py-3.5 rounded-xl font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-500 shadow-[0_0_40px_rgba(0,174,239,0.45)]"
                >
                  Créer un compte
                </button>
                <button
                  type="button"
                  className="px-7 py-3.5 rounded-xl font-semibold border border-white/25 bg-black/40 hover:border-cyan-400/50 transition-colors"
                >
                  Devenir prestataire
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />

      <AnimatePresence>
        {detailOpen && selected && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-0 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="Fermer"
              className="absolute inset-0 bg-black/75 backdrop-blur-sm"
              onClick={() => setDetailOpen(false)}
            />
            <motion.div
              initial={{ y: 80, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 60, opacity: 0 }}
              transition={{ type: 'spring', damping: 26, stiffness: 280 }}
              className="relative w-full sm:max-w-lg max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl border border-cyan-400/30 bg-[#0a0d12] shadow-[0_0_60px_rgba(0,174,239,0.3)]"
            >
              <div className="relative h-48 sm:h-56">
                <img
                  src={selected.image}
                  alt={selected.title}
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0d12] via-transparent to-black/30" />
                <button
                  type="button"
                  onClick={() => setDetailOpen(false)}
                  className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/60 border border-white/20 text-white hover:border-cyan-400/50"
                >
                  ×
                </button>
                <span
                  className="absolute bottom-4 left-4 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-black"
                  style={{ backgroundColor: STATUS_META[selected.status].color }}
                >
                  {STATUS_META[selected.status].label}
                </span>
              </div>
              <div className="p-5 sm:p-6">
                <p className="text-xs uppercase tracking-widest text-cyan-400 mb-1">
                  {selected.category}
                </p>
                <h3 className="font-display text-2xl font-bold mb-2">
                  {selected.title}
                </h3>
                <p className="text-sm text-zinc-400 leading-relaxed mb-5">
                  {selected.description}
                </p>
                <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[10px] uppercase text-zinc-500 tracking-wider">
                      Budget
                    </p>
                    <p className="font-display text-xl font-bold text-cyan-300">
                      {selected.price} €
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                    <p className="text-[10px] uppercase text-zinc-500 tracking-wider">
                      Distance
                    </p>
                    <p className="font-display text-xl font-bold">
                      {selected.distance} km
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mb-6">
                  <img
                    src={selected.authorAvatar}
                    alt=""
                    className="h-10 w-10 rounded-full object-cover border border-cyan-400/40"
                  />
                  <div>
                    <p className="text-sm font-semibold">{selected.author}</p>
                    <p className="text-xs text-zinc-400">
                      {selected.address}, {selected.city} · ★ {selected.rating} (
                      {selected.reviews} avis)
                    </p>
                  </div>
                </div>
                <div className="flex flex-col sm:flex-row gap-2">
                  <button
                    type="button"
                    className="flex-1 py-3 rounded-xl font-bold text-black bg-gradient-to-r from-cyan-400 to-blue-500"
                  >
                    Se positionner
                  </button>
                  <button
                    type="button"
                    className="flex-1 py-3 rounded-xl font-semibold border border-white/20 hover:border-cyan-400/40 transition-colors"
                  >
                    Contacter
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Home;
