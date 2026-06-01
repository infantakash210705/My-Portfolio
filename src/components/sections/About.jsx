import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiCode, FiShield, FiZap, FiTarget } from 'react-icons/fi';
import { personalInfo } from '../../data/portfolio';

const traits = [
  { icon: FiCode, label: 'Full-Stack Dev', desc: 'MERN stack applications', color: 'text-cyan-400' },
  { icon: FiShield, label: 'Cybersecurity', desc: 'SOC & threat analysis', color: 'text-purple-400' },
  { icon: FiZap, label: 'Fast Learner', desc: 'Continuous growth mindset', color: 'text-amber-400' },
  { icon: FiTarget, label: 'Goal-Oriented', desc: 'Career-focused developer', color: 'text-emerald-400' },
];

export default function About() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-radial from-purple-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Get to Know Me</span>
          <h2 className="section-title mt-2">About <span className="gradient-text">Me</span></h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Visual */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-sm mx-auto">
              {/* Main card */}
              <div className="glass rounded-3xl p-8 border border-cyan-500/20 relative overflow-hidden">
                {/* Scan line effect */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                  <motion.div
                    animate={{ y: ['0%', '100%'] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent"
                  />
                </div>

                {/* Avatar */}
                <div className="w-24 h-24 mx-auto rounded-2xl bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center mb-6">
                  <span className="font-display font-black text-4xl text-dark-bg">IA</span>
                </div>

                <h3 className="font-display text-2xl font-bold text-center mb-1">Infant Akash W</h3>
                <p className="text-center text-cyan-400 font-mono text-sm mb-6">B.Tech IT • Class of 2027</p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3">
                  {[
                    { v: '15+', l: 'Projects' },
                    { v: '6', l: 'Certs' },
                    { v: '2027', l: 'Grad' },
                  ].map(({ v, l }) => (
                    <div key={l} className="bg-dark-bg/50 rounded-xl p-3 text-center">
                      <div className="font-display font-black text-xl gradient-text">{v}</div>
                      <div className="font-mono text-xs text-slate-500 mt-0.5">{l}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating tags */}
              {['React', 'Node.js', 'Splunk', 'MongoDB'].map((tag, i) => (
                <motion.div
                  key={tag}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="absolute skill-tag"
                  style={{
                    top: i < 2 ? `${i * 60 + 10}%` : `${(i - 2) * 60 + 20}%`,
                    [i % 2 === 0 ? 'left' : 'right']: '-3rem',
                  }}
                >
                  {tag}
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="space-y-6"
          >
            {personalInfo.about.map((para, i) => (
              <motion.p
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.35 + i * 0.1 }}
                className="text-slate-400 leading-relaxed text-base sm:text-lg"
              >
                {para}
              </motion.p>
            ))}

            {/* Trait cards */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              {traits.map(({ icon: Icon, label, desc, color }, i) => (
                <motion.div
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  whileHover={{ y: -3, scale: 1.02 }}
                  className="glass rounded-xl p-4 border border-white/5 hover:border-white/10 transition-all cursor-default"
                >
                  <Icon className={`${color} mb-2`} size={20} />
                  <div className="font-display font-semibold text-sm text-slate-200">{label}</div>
                  <div className="font-mono text-xs text-slate-500 mt-0.5">{desc}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
