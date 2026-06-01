import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { skills } from '../../data/portfolio';

const categoryColors = {
  Frontend: { accent: '#00d4ff', bg: 'from-cyan-500/20 to-transparent' },
  Backend: { accent: '#00ff88', bg: 'from-emerald-500/20 to-transparent' },
  Database: { accent: '#f59e0b', bg: 'from-amber-500/20 to-transparent' },
  Programming: { accent: '#a855f7', bg: 'from-purple-500/20 to-transparent' },
  Cybersecurity: { accent: '#f43f5e', bg: 'from-rose-500/20 to-transparent' },
  Tools: { accent: '#64748b', bg: 'from-slate-500/20 to-transparent' },
};

function SkillBar({ name, level, accent, delay, inView }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1.5">
        <span className="font-body text-sm text-slate-300">{name}</span>
        <span className="font-mono text-xs" style={{ color: accent }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-dark-muted/50 rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : { width: 0 }}
          transition={{ duration: 1, delay, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: `linear-gradient(90deg, ${accent}88, ${accent})` }}
        />
      </div>
    </div>
  );
}

export default function Skills() {
  const [active, setActive] = useState('Frontend');
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const cats = Object.keys(skills);
  const { accent } = categoryColors[active];

  return (
    <section id="skills" className="py-24 bg-dark-surface/30 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Technical Arsenal</span>
          <h2 className="section-title mt-2">My <span className="gradient-text">Skills</span></h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            A curated set of technologies I use to build secure, scalable, and beautiful digital products.
          </p>
        </motion.div>

        {/* Category tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {cats.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setActive(cat)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.96 }}
              className={`px-5 py-2 rounded-xl font-display text-sm font-semibold transition-all duration-300 border
                ${active === cat
                  ? 'border-transparent text-dark-bg'
                  : 'glass border-white/10 text-slate-400 hover:text-slate-200 hover:border-white/20'
                }`}
              style={active === cat ? { background: `linear-gradient(135deg, ${categoryColors[cat].accent}, ${categoryColors[cat].accent}88)` } : {}}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills display */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Progress bars */}
          <motion.div
            key={active}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
            className={`glass rounded-2xl p-6 bg-gradient-to-br ${categoryColors[active].bg} border border-white/5`}
          >
            <h3 className="font-display font-bold text-lg mb-6" style={{ color: accent }}>
              {active} Skills
            </h3>
            {skills[active].map((s, i) => (
              <SkillBar key={s.name} {...s} accent={accent} delay={i * 0.1} inView={inView} />
            ))}
          </motion.div>

          {/* Tag cloud */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="space-y-4"
          >
            {cats.map((cat, catIdx) => (
              <motion.div
                key={cat}
                initial={{ opacity: 0, y: 15 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.3 + catIdx * 0.08 }}
                className="glass rounded-xl p-4 border border-white/5"
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="w-2 h-2 rounded-full" style={{ background: categoryColors[cat].accent }} />
                  <span className="font-display text-xs font-semibold text-slate-400 uppercase tracking-wider">{cat}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills[cat].map(s => (
                    <motion.span
                      key={s.name}
                      whileHover={{ scale: 1.05 }}
                      onClick={() => setActive(cat)}
                      className="skill-tag cursor-pointer"
                      style={{ borderColor: active === cat ? `${categoryColors[cat].accent}40` : undefined }}
                    >
                      {s.name}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
