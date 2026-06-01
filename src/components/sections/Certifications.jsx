import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiExternalLink, FiAward } from 'react-icons/fi';
import { certifications } from '../../data/portfolio';

export default function Certifications() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <section id="certifications" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Verified Credentials</span>
          <h2 className="section-title mt-2">My <span className="gradient-text">Certifications</span></h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            Industry-recognized certifications validating my expertise in development and cybersecurity.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, i) => (
            <motion.a
              key={i}
              href={cert.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.08 }}
              whileHover={{ y: -5, scale: 1.02 }}
              className="group glass rounded-2xl p-6 border border-white/5 hover:border-white/15 transition-all duration-300 relative overflow-hidden block"
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 bg-gradient-to-br ${cert.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`} />

              <div className="relative z-10">
                {/* Icon */}
                <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${cert.color} flex items-center justify-center text-2xl mb-4 shadow-lg`}>
                  {cert.icon}
                </div>

                <h3 className="font-display font-bold text-slate-100 text-base mb-1 leading-tight group-hover:text-white transition-colors">
                  {cert.title}
                </h3>
                <p className="text-slate-400 text-sm mb-3">{cert.issuer}</p>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <FiAward size={12} className="text-amber-400" />
                    <span className="font-mono text-xs text-amber-400">{cert.date}</span>
                  </div>
                  <div className="flex items-center gap-1 text-xs font-mono text-slate-500 group-hover:text-cyan-400 transition-colors">
                    Verify <FiExternalLink size={11} />
                  </div>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
