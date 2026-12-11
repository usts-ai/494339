import React from 'react';
import { motion } from 'framer-motion';
import { Mission, STATUS_META } from '../data/missions';

interface Props {
  mission: Mission;
  active?: boolean;
  onSelect: (mission: Mission) => void;
}

const MissionCard: React.FC<Props> = ({ mission, active, onSelect }) => {
  const meta = STATUS_META[mission.status];

  return (
    <motion.button
      type="button"
      layout
      whileHover={{ y: -4 }}
      onClick={() => onSelect(mission)}
      className={`w-full text-left rounded-xl overflow-hidden border transition-shadow ${
        active
          ? 'border-cyan-400/70 shadow-[0_0_28px_rgba(0,174,239,0.35)]'
          : 'border-white/10 hover:border-cyan-400/40 hover:shadow-[0_0_20px_rgba(0,174,239,0.2)]'
      } bg-zinc-900/80 backdrop-blur`}
    >
      <div className="relative h-36 overflow-hidden">
        <img
          src={mission.image}
          alt={mission.title}
          className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
        <span
          className="absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase tracking-wider text-black"
          style={{ backgroundColor: meta.color, boxShadow: `0 0 16px ${meta.glow}` }}
        >
          {meta.label}
        </span>
        <span className="absolute bottom-3 right-3 font-display text-lg font-bold text-white">
          {mission.price} €
        </span>
      </div>
      <div className="p-4">
        <p className="text-[11px] uppercase tracking-widest text-cyan-400/90 mb-1">
          {mission.category} · {mission.distance} km
        </p>
        <h3 className="text-sm font-semibold text-white leading-snug mb-2 line-clamp-2">
          {mission.title}
        </h3>
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs text-zinc-400 truncate">
            {mission.address}, {mission.city}
          </p>
          <p className="text-xs text-amber-300 whitespace-nowrap">
            ★ {mission.rating}
          </p>
        </div>
      </div>
    </motion.button>
  );
};

export default MissionCard;
