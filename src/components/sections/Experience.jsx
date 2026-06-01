import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiBriefcase, FiCalendar, FiMapPin } from 'react-icons/fi';
import { experience } from '../../data/portfolio';

export default function Experience() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="experience" className="py-24 relative overflow-hidden bg-dark-bg">
      <div className="absolute inset-0 bg-gradient-radial from-purple-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10" ref={ref}>
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Professional Path</span>
          <h2 className="section-title mt-2">Work <span className="gradient-text">Experience</span></h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Practical industry experience building scalable web solutions and collaborating in development workflows.
          </p>
        </motion.div>

        {/* Experience Timeline */}
        <div className="relative">
          {/* Timeline central line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-purple-500/50 via-cyan-500/50 to-transparent" />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
                className={`relative flex flex-col md:flex-row items-start gap-6 md:gap-0 ${
                  i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Timeline node icon */}
                <div className="absolute left-6 md:left-1/2 -translate-x-1/2 w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-cyan-500 border border-dark-bg z-10 flex items-center justify-center shadow-lg shadow-purple-500/20">
                  <FiBriefcase className="text-dark-bg" size={16} />
                </div>

                {/* Left side spacer */}
                <div className="hidden md:block w-1/2" />

                {/* Right side card */}
                <div className={`ml-12 md:ml-0 w-full md:w-1/2 ${i % 2 === 0 ? 'md:pl-10' : 'md:pr-10'}`}>
                  <motion.div
                    whileHover={{ y: -4 }}
                    className="glass rounded-3xl p-6 border border-white/5 hover:border-purple-500/20 transition-all duration-300 relative group overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

                    <div className="relative z-10">
                      {/* Header */}
                      <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
                        <div>
                          <span className="inline-block px-3 py-1 bg-purple-500/10 border border-purple-500/20 rounded-full text-xs font-mono text-purple-400 mb-2">
                            {exp.company}
                          </span>
                          <h3 className="font-display font-bold text-xl text-slate-100 group-hover:text-cyan-400 transition-colors">
                            {exp.role}
                          </h3>
                        </div>
                        <span className="text-3xl filter saturate-75">{exp.icon}</span>
                      </div>

                      {/* Period & Location */}
                      <div className="flex flex-wrap gap-4 text-xs font-mono text-slate-500 mb-5">
                        <span className="flex items-center gap-1.5">
                          <FiCalendar size={13} className="text-slate-600" />
                          {exp.period}
                        </span>
                        <span className="flex items-center gap-1.5">
                          <FiMapPin size={13} className="text-slate-600" />
                          {exp.location}
                        </span>
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-3">
                        {exp.highlights.map((highlight, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-400 leading-relaxed">
                            <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-cyan-400 shrink-0" />
                            <span>{highlight}</span>
                          </li>
                        ))}
                      </ul>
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
