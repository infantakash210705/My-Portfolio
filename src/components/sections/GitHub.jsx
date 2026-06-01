import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiStar, FiGitCommit, FiCode } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolio';

const stats = [
  { icon: FiGitCommit, label: 'Total Commits', value: '500+', color: 'text-cyan-400' },
  { icon: FiStar, label: 'Stars Earned', value: '45+', color: 'text-amber-400' },
  { icon: FiCode, label: 'Repositories', value: '20+', color: 'text-purple-400' },
  { icon: FiGithub, label: 'Contributions', value: '300+', color: 'text-emerald-400' },
];

const languages = [
  { name: 'JavaScript', pct: 38, color: '#f7df1e' },
  { name: 'Python', pct: 22, color: '#3776ab' },
  { name: 'HTML/CSS', pct: 20, color: '#e34c26' },
  { name: 'Java', pct: 12, color: '#b07219' },
  { name: 'C', pct: 8, color: '#555555' },
];

// Precompute simulated contributions outside the component to keep renders pure
const contributions = Array.from({ length: 52 * 7 }).map(() => {
  const intensity = Math.random();
  return intensity > 0.85 ? 4 : intensity > 0.65 ? 3 : intensity > 0.4 ? 2 : intensity > 0.2 ? 1 : 0;
});

export default function GitHub() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="github" className="py-24 bg-dark-surface/30 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Open Source Activity</span>
          <h2 className="section-title mt-2">GitHub <span className="gradient-text">Activity</span></h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Stats */}
          <div className="space-y-4">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <h3 className="font-display font-bold mb-6 flex items-center gap-2">
                <FiGithub className="text-slate-400" /> GitHub Statistics
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {stats.map(({ icon: Icon, label, value, color }) => (
                  <div key={label} className="bg-dark-bg/50 rounded-xl p-4">
                    <Icon className={`${color} mb-2`} size={18} />
                    <div className={`font-display font-black text-2xl ${color}`}>{value}</div>
                    <div className="font-mono text-xs text-slate-500 mt-0.5">{label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Languages */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: 0.2 }}
              className="glass rounded-2xl p-6 border border-white/5"
            >
              <h3 className="font-display font-semibold mb-5 text-slate-200">Most Used Languages</h3>
              {/* Bar */}
              <div className="h-3 rounded-full overflow-hidden flex mb-4">
                {languages.map(l => (
                  <motion.div
                    key={l.name}
                    initial={{ width: 0 }}
                    animate={inView ? { width: `${l.pct}%` } : {}}
                    transition={{ duration: 1, delay: 0.3 }}
                    style={{ background: l.color }}
                  />
                ))}
              </div>
              <div className="space-y-2">
                {languages.map(l => (
                  <div key={l.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="w-2.5 h-2.5 rounded-full" style={{ background: l.color }} />
                      <span className="font-mono text-xs text-slate-300">{l.name}</span>
                    </div>
                    <span className="font-mono text-xs text-slate-500">{l.pct}%</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Contribution graph mockup */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="glass rounded-2xl p-6 border border-white/5"
          >
            <h3 className="font-display font-semibold mb-5 text-slate-200 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Contribution Activity (2024)
            </h3>
            {/* Simulated contribution grid */}
            <div className="overflow-x-auto">
              <div className="grid gap-1" style={{ gridTemplateColumns: 'repeat(52, 1fr)' }}>
                {contributions.map((lvl, i) => {
                  const colors = ['bg-dark-muted/20', 'bg-emerald-900/60', 'bg-emerald-700/70', 'bg-emerald-500/80', 'bg-emerald-400'];
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0 }}
                      animate={inView ? { opacity: 1 } : {}}
                      transition={{ delay: (i / (52 * 7)) * 0.8 }}
                      className={`w-2.5 h-2.5 rounded-sm ${colors[lvl]} hover:scale-125 transition-transform cursor-pointer`}
                      title={`${lvl > 0 ? lvl * 2 : 0} contributions`}
                    />
                  );
                })}
              </div>
            </div>
            <div className="flex items-center justify-between mt-4">
              <span className="font-mono text-xs text-slate-500">Less</span>
              <div className="flex gap-1">
                {['bg-dark-muted/20', 'bg-emerald-900/60', 'bg-emerald-700/70', 'bg-emerald-500/80', 'bg-emerald-400'].map((c, i) => (
                  <div key={i} className={`w-3 h-3 rounded-sm ${c}`} />
                ))}
              </div>
              <span className="font-mono text-xs text-slate-500">More</span>
            </div>
            <motion.a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -2 }}
              className="mt-6 w-full btn-ghost flex items-center justify-center gap-2 text-sm"
            >
              <FiGithub size={15} /> View GitHub Profile
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
