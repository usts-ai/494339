import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mission, STATUS_META } from '../data/missions';

interface Props {
  missions: Mission[];
  selectedId: string | null;
  onSelect: (mission: Mission) => void;
}

const MissionMap: React.FC<Props> = ({ missions, selectedId, onSelect }) => {
  const [hovered, setHovered] = useState<string | null>(null);
  const selected = missions.find((m) => m.id === selectedId) || null;
  const tipId = hovered || selectedId;
  const tip = missions.find((m) => m.id === tipId) || null;

  return (
    <div className="relative w-full h-[420px] sm:h-[520px] lg:h-[640px] rounded-2xl overflow-hidden border border-cyan-400/20 bg-[#070b10] shadow-[0_0_60px_rgba(0,174,239,0.12)]">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,174,239,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(0,174,239,0.08) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background:
            'radial-gradient(circle at 30% 40%, rgba(0,174,239,0.25), transparent 40%), radial-gradient(circle at 70% 60%, rgba(64,224,208,0.18), transparent 35%), radial-gradient(circle at 50% 80%, rgba(230,0,35,0.12), transparent 30%)',
        }}
      />

      <svg
        className="absolute inset-0 w-full h-full opacity-50"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <path
          d="M8,72 C18,60 22,55 30,48 C38,42 45,40 52,36 C60,32 68,28 78,24"
          fill="none"
          stroke="rgba(0,174,239,0.35)"
          strokeWidth="0.4"
        />
        <path
          d="M5,40 C20,42 35,50 48,55 C62,60 75,58 92,50"
          fill="none"
          stroke="rgba(64,224,208,0.25)"
          strokeWidth="0.35"
        />
        <path
          d="M12,20 C25,28 40,35 55,45 C70,55 80,70 88,85"
          fill="none"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="0.3"
        />
        <circle cx="42" cy="48" r="12" fill="none" stroke="rgba(0,174,239,0.15)" strokeWidth="0.3" />
        <circle cx="42" cy="48" r="20" fill="none" stroke="rgba(0,174,239,0.1)" strokeWidth="0.25" strokeDasharray="1 1" />
      </svg>

      <div className="absolute top-3 left-3 right-3 sm:top-4 sm:left-4 sm:right-auto z-20 flex flex-wrap gap-2">
        <div className="px-3 py-1.5 rounded-md bg-black/70 border border-cyan-400/30 backdrop-blur text-[10px] sm:text-xs font-semibold tracking-wider text-cyan-300 uppercase">
          Radar · Lyon Métropole
        </div>
        <div className="px-3 py-1.5 rounded-md bg-black/70 border border-white/10 backdrop-blur text-[10px] sm:text-xs text-zinc-300">
          {missions.length} missions dans un rayon de 5 km
        </div>
      </div>

      <div className="absolute bottom-3 left-3 z-20 flex flex-wrap gap-2 max-w-[90%]">
        {(Object.keys(STATUS_META) as Array<keyof typeof STATUS_META>).map((key) => (
          <div
            key={key}
            className="flex items-center gap-1.5 px-2 py-1 rounded-md bg-black/75 border border-white/10 text-[10px] text-zinc-300"
          >
            <span
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: STATUS_META[key].color,
                boxShadow: `0 0 8px ${STATUS_META[key].glow}`,
              }}
            />
            {STATUS_META[key].label}
          </div>
        ))}
      </div>

      {missions.map((mission) => {
        const meta = STATUS_META[mission.status];
        const isActive = selectedId === mission.id || hovered === mission.id;
        return (
          <motion.button
            key={mission.id}
            type="button"
            style={{ left: `${mission.x}%`, top: `${mission.y}%` }}
            className="absolute z-10 -translate-x-1/2 -translate-y-1/2"
            onMouseEnter={() => setHovered(mission.id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onSelect(mission)}
            whileHover={{ scale: 1.15 }}
            animate={{ scale: isActive ? 1.2 : 1 }}
          >
            <span
              className="absolute inset-0 rounded-full animate-ping opacity-40"
              style={{ backgroundColor: meta.color }}
            />
            <span
              className="relative flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-full border-2 border-black"
              style={{
                backgroundColor: meta.color,
                boxShadow: `0 0 18px ${meta.glow}`,
              }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-black/70" />
            </span>
          </motion.button>
        );
      })}

      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-[5] pointer-events-none"
        aria-hidden
      >
        <div className="relative h-16 w-16 sm:h-20 sm:w-20">
          <div className="absolute inset-0 rounded-full border border-cyan-400/40 animate-[spin_8s_linear_infinite]" />
          <div className="absolute inset-2 rounded-full border border-dashed border-cyan-300/30" />
          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400 shadow-[0_0_16px_rgba(0,174,239,0.9)]" />
        </div>
      </div>

      <AnimatePresence>
        {tip && (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 8, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.96 }}
            className="absolute z-30 w-[220px] sm:w-[260px] rounded-xl border border-cyan-400/30 bg-black/90 backdrop-blur-xl p-3 shadow-[0_0_30px_rgba(0,174,239,0.25)]"
            style={{
              left: `min(max(${tip.x}%, 28%), 72%)`,
              top: `calc(${Math.max(tip.y - 18, 8)}%)`,
              transform: 'translateX(-50%)',
            }}
          >
            <div className="flex gap-3">
              <img
                src={tip.image}
                alt=""
                className="h-14 w-14 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-wider text-cyan-400">
                  {STATUS_META[tip.status].label}
                </p>
                <p className="text-xs font-semibold text-white line-clamp-2">
                  {tip.title}
                </p>
                <p className="text-[11px] text-zinc-400 mt-1">
                  {tip.price} € · {tip.distance} km
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {selected && (
        <div className="absolute bottom-3 right-3 z-20 hidden sm:block">
          <div className="px-3 py-2 rounded-lg bg-black/80 border border-white/15 text-xs text-zinc-300">
            Mission ciblée · <span className="text-cyan-300">{selected.city}</span>
          </div>
        </div>
      )}
    </div>
  );
};

export default MissionMap;
