import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiGithub, FiExternalLink, FiX, FiFilter } from 'react-icons/fi';
import { projects } from '../../data/portfolio';

const categories = ['All', 'Full Stack', 'Cybersecurity'];

function ProjectCard({ project, onClick, index }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ delay: index * 0.08 }}
      layout
      onClick={() => onClick(project)}
      className="group glass rounded-2xl overflow-hidden border border-white/5 hover:border-white/15 transition-all duration-300 cursor-pointer hover:shadow-xl hover:shadow-black/20"
      whileHover={{ y: -6 }}
    >
      {/* Card top */}
      <div className={`h-44 bg-gradient-to-br ${project.color} relative overflow-hidden flex items-center justify-center`}>
        <span className="text-6xl">{project.icon}</span>
        <div className="absolute inset-0 bg-dark-bg/40 group-hover:bg-dark-bg/20 transition-colors" />
        {project.featured && (
          <div className="absolute top-3 right-3 px-2 py-0.5 bg-dark-bg/80 rounded-full border border-cyan-500/40">
            <span className="font-mono text-xs text-cyan-400">Featured</span>
          </div>
        )}
        <div className="absolute top-3 left-3 px-2 py-0.5 glass rounded-full">
          <span className="font-mono text-xs text-slate-300">{project.category}</span>
        </div>
      </div>

      {/* Card body */}
      <div className="p-6">
        <h3 className="font-display font-bold text-lg text-slate-100 mb-2 group-hover:text-cyan-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-slate-400 text-sm leading-relaxed mb-4 line-clamp-2">{project.description}</p>
        <div className="flex flex-wrap gap-1.5 mb-5">
          {project.tech.slice(0, 4).map(t => (
            <span key={t} className="skill-tag text-xs">{t}</span>
          ))}
          {project.tech.length > 4 && (
            <span className="skill-tag text-xs">+{project.tech.length - 4}</span>
          )}
        </div>
        <div className="flex gap-3">
          <a href={project.live} target="_blank" rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs font-mono text-cyan-400 hover:text-cyan-300 transition-colors">
            <FiExternalLink size={13} /> Live Demo
          </a>
          <a href={project.github} target="_blank" rel="noopener noreferrer"
            onClick={e => e.stopPropagation()}
            className="flex items-center gap-1.5 text-xs font-mono text-slate-400 hover:text-slate-200 transition-colors">
            <FiGithub size={13} /> Source
          </a>
        </div>
      </div>
    </motion.div>
  );
}

function Modal({ project, onClose }) {
  if (!project) return null;
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-lg bg-dark-card border border-white/10 rounded-3xl overflow-hidden max-h-[90vh] overflow-y-auto"
      >
        <div className={`h-52 bg-gradient-to-br ${project.color} flex items-center justify-center relative`}>
          <span className="text-7xl">{project.icon}</span>
          <button onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 glass rounded-xl flex items-center justify-center text-white/70 hover:text-white">
            <FiX />
          </button>
        </div>
        <div className="p-7">
          <div className="flex items-start justify-between mb-3">
            <h3 className="font-display font-bold text-xl text-slate-100">{project.title}</h3>
            <span className="skill-tag ml-2 shrink-0">{project.category}</span>
          </div>
          <p className="text-slate-400 text-sm leading-relaxed mb-6">{project.longDescription}</p>
          <div className="mb-6">
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-3">Technologies Used</h4>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => <span key={t} className="skill-tag">{t}</span>)}
            </div>
          </div>
          <div className="flex gap-3">
            <a href={project.live} target="_blank" rel="noopener noreferrer" className="btn-primary flex items-center gap-2 text-sm flex-1 justify-center">
              <FiExternalLink size={15} /> Live Demo
            </a>
            <a href={project.github} target="_blank" rel="noopener noreferrer" className="btn-ghost flex items-center gap-2 text-sm flex-1 justify-center">
              <FiGithub size={15} /> GitHub
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState(null);
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.05 });

  const filtered = filter === 'All' ? projects : projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-24 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">What I've Built</span>
          <h2 className="section-title mt-2">Featured <span className="gradient-text">Projects</span></h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            A selection of projects spanning full-stack development and cybersecurity.
          </p>
        </motion.div>

        {/* Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-2 mb-10"
        >
          <FiFilter className="text-slate-500 mt-2.5" size={14} />
          {categories.map(cat => (
            <motion.button
              key={cat}
              onClick={() => setFilter(cat)}
              whileHover={{ y: -1 }}
              whileTap={{ scale: 0.96 }}
              className={`px-4 py-2 rounded-lg font-mono text-sm transition-all duration-200 border
                ${filter === cat
                  ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-300'
                  : 'glass border-white/10 text-slate-400 hover:border-white/20 hover:text-slate-200'
                }`}
            >
              {cat}
            </motion.button>
          ))}
        </motion.div>

        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((p, i) => (
              <ProjectCard key={p.id} project={p} onClick={setSelected} index={i} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <AnimatePresence>
        {selected && <Modal project={selected} onClose={() => setSelected(null)} />}
      </AnimatePresence>
    </section>
  );
}
