import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { achievements } from '../../data/portfolio';

function CustomCounter({ end, duration = 2, delay = 0 }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTimestamp = null;
    const startCount = 0;
    let animationFrameId;

    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / (duration * 1000), 1);
      setCount(Math.floor(progress * (end - startCount) + startCount));
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };

    const timeout = setTimeout(() => {
      animationFrameId = window.requestAnimationFrame(step);
    }, delay * 1000);

    return () => {
      clearTimeout(timeout);
      if (animationFrameId) {
        window.cancelAnimationFrame(animationFrameId);
      }
    };
  }, [end, duration, delay]);

  return <>{count}</>;
}

export default function Achievements() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.2 });

  return (
    <section className="py-20 bg-gradient-to-r from-dark-surface/50 via-cyan-950/10 to-dark-surface/50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6" ref={ref}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {achievements.map((a, i) => (
            <motion.div
              key={a.label}
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              animate={inView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -5 }}
              className="glass rounded-2xl p-6 text-center border border-white/5 hover:border-cyan-500/20 transition-all"
            >
              <div className="font-display font-black text-4xl md:text-5xl gradient-text mb-2">
                {inView ? (
                  <><CustomCounter end={a.value} duration={2} delay={i * 0.1} />{a.suffix}</>
                ) : '0'}
              </div>
              <div className="font-mono text-xs text-slate-400 uppercase tracking-wider">{a.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
