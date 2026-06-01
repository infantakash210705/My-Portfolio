import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { education } from '../../data/portfolio';

export default function Education() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="education" className="py-24 bg-dark-surface/30 relative">
      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Academic Journey</span>
          <h2 className="section-title mt-2">My <span className="gradient-text">Education</span></h2>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-cyan-500/50 via-purple-500/50 to-transparent" />

          <div className="space-y-10">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className={`relative flex items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Dot */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-cyan-400 to-purple-500 border-2 border-dark-bg z-10 mt-6" />

                {/* Spacer for opposite side */}
                <div className="hidden md:block w-1/2" />

                {/* Card */}
                <div className={`ml-12 md:ml-0 w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-8' : 'md:pr-8'}`}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    className="glass rounded-2xl p-6 border border-white/5 hover:border-cyan-500/20 transition-all"
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <div className="font-mono text-xs text-cyan-400 mb-1">{edu.year}</div>
                        <h3 className="font-display font-bold text-lg text-slate-100">{edu.degree}</h3>
                        <p className="text-slate-300 font-medium text-sm mt-0.5">{edu.institution}</p>
                        <p className="text-slate-500 text-xs mt-0.5">{edu.location}</p>
                      </div>
                      <span className="text-3xl">{edu.icon}</span>
                    </div>
                    <div className="inline-block px-3 py-1 bg-emerald-500/10 border border-emerald-500/30 rounded-full mb-4">
                      <span className="font-mono text-xs text-emerald-400">{edu.grade}</span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {edu.highlights.map(h => (
                        <span key={h} className="skill-tag text-xs">{h}</span>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
