import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { ChevronDown, ChevronRight, Target } from 'lucide-react'
import { programs, getProgramMuscles, getProgramImages, getProgramHeroUrl } from '../data/exercises'
import { staggerContainer, staggerItem, getExerciseImage } from '../lib/animations'

const goalStyles = {
  'GET LEAN': { color: '#7EB8C9', pattern: 'pattern-waves' },
  'BUILD MUSCLE': { color: '#E8B86D', pattern: 'pattern-circles' },
  'LOSE WEIGHT': { color: '#81B29A', pattern: 'pattern-stripes' },
  'BUILD STRENGTH': { color: '#E07A5F', pattern: 'pattern-hexagons' },
  'OVERALL FITNESS': { color: '#C9A0DC', pattern: 'pattern-chevrons' },
  'GET IN SHAPE': { color: '#6ECB8B', pattern: 'pattern-dots' },
  'BULK UP': { color: '#D4A373', pattern: 'pattern-zigzag' },
}

const MUSCLE_COLORS = {
  Chest: '#E07A5F', Back: '#7EB8C9', Shoulders: '#C9A0DC', Biceps: '#E8B86D',
  Triceps: '#E8B86D', Quads: '#81B29A', Hamstrings: '#81B29A', Glutes: '#E07A5F',
  Calves: '#F0B060', Core: '#7EB8C9', Forearms: '#A8A29E',
}

function LibraryProgramCard({ prog, onSelect }) {
  const [heroFailed, setHeroFailed] = useState(false)
  const style = goalStyles[prog.goal] || goalStyles['BUILD MUSCLE']
  const muscles = useMemo(() => getProgramMuscles(prog), [prog])
  const images = useMemo(() => getProgramImages(prog, 2), [prog])
  const topMuscles = muscles.slice(0, 4)
  const heroUrl = getProgramHeroUrl(prog.id)

  return (
    <motion.button
      key={prog.id}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(prog)}
      className="w-full text-left relative overflow-hidden rounded-[16px] border border-white/[0.04]"
    >
      {/* Hero or exercise images */}
      <div className="flex h-[110px] relative">
        {!heroFailed ? (
          <img
            src={heroUrl}
            alt={prog.name}
            className="w-full h-full object-cover"
            loading="lazy"
            onError={() => setHeroFailed(true)}
          />
        ) : images.length > 0 ? images.map((img, i) => (
          <div key={img.imageId} className="flex-1 relative overflow-hidden">
            <img
              src={getExerciseImage(img.imageId, 0)}
              alt={img.name}
              className="w-full h-full object-cover"
              loading="lazy"
              onError={e => { e.target.style.display = 'none' }}
            />
            {i === 0 && images.length > 1 && <div className="absolute right-0 top-0 bottom-0 w-px bg-black/40" />}
          </div>
        )) : (
          <div className={`flex-1 ${style.pattern} opacity-30`} style={{ background: `${style.color}08` }} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#08080E] via-[#08080E]/50 to-[#08080E]/20" />

        {/* Goal badge */}
        <div
          className="absolute top-3 left-3 font-display font-black italic text-lg uppercase tracking-wide"
          style={{ color: style.color, textShadow: `0 0 12px ${style.color}50` }}
        >
          {prog.goal}
        </div>

        <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center backdrop-blur-md">
          <ChevronRight size={16} className="text-white" />
        </div>
      </div>

      {/* Content */}
      <div className="p-4 pt-0 -mt-4 relative z-10" style={{ background: 'linear-gradient(to bottom, transparent, #08080E 12px)' }}>
        <div className="pt-5">
          <div className="text-sm font-semibold text-white">{prog.name}</div>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-vf-surface3 text-vf-dim">{prog.type}</span>
            <span className="text-[10px] text-vf-muted">{prog.days.length} days/week</span>
          </div>

          {/* Muscle groups */}
          <div className="flex items-center gap-1.5 mt-2.5 flex-wrap">
            <Target size={10} className="text-vf-muted shrink-0" />
            {topMuscles.map(m => (
              <span
                key={m.name}
                className="text-[9px] font-semibold px-2 py-0.5 rounded-full"
                style={{ color: MUSCLE_COLORS[m.name] || '#888', background: `${MUSCLE_COLORS[m.name] || '#888'}15`, border: `1px solid ${MUSCLE_COLORS[m.name] || '#888'}20` }}
              >
                {m.name}
              </span>
            ))}
            {muscles.length > 4 && (
              <span className="text-[9px] text-vf-muted font-medium">+{muscles.length - 4}</span>
            )}
          </div>
        </div>
      </div>
    </motion.button>
  )
}

export default function ProgramLibrary({ onSelectProgram }) {
  const [selectedFilter, setSelectedFilter] = useState(null)

  const filters = ['Equipment (64)', 'Muscles (16)', '75-90 Min', 'Advanced Exercises']

  return (
    <motion.div className="space-y-6" variants={staggerContainer} initial="initial" animate="animate">
      <motion.div variants={staggerItem} className="flex items-center justify-between">
        <h1 className="text-[26px] font-display font-black text-vf-text">Library</h1>
      </motion.div>

      <motion.div variants={staggerItem} className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1">
        {filters.map((f, i) => (
          <motion.button
            key={i}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedFilter(f === selectedFilter ? null : f)}
            className={`shrink-0 px-4 py-2 rounded-[20px] text-xs font-semibold flex items-center gap-1.5 transition-all ${
              f === selectedFilter ? 'bg-vf-surface4 border-vf-accent text-vf-accent' : 'bg-vf-surface2 text-vf-text border-transparent'
            } border`}
          >
            {f}
            <ChevronDown size={14} className={f === selectedFilter ? 'text-vf-accent' : 'text-vf-dim'} />
          </motion.button>
        ))}
      </motion.div>

      {[3, 4, 5, 6, 7].map(days => {
        const dayPrograms = programs[days]
        if (!dayPrograms || dayPrograms.length === 0) return null

        return (
          <motion.div key={days} variants={staggerItem} className="space-y-3">
            <h2 className="text-sm font-bold text-vf-dim uppercase tracking-wider">{days} Days a Week</h2>
            <div className="space-y-3">
              {dayPrograms.map(prog => (
                <LibraryProgramCard key={prog.id} prog={prog} onSelect={onSelectProgram} />
              ))}
            </div>
          </motion.div>
        )
      })}
    </motion.div>
  )
}
