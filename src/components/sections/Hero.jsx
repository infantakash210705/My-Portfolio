import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiMail, FiDownload, FiChevronDown, FiMessageSquare } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import ParticleBackground from '../ui/ParticleBackground';
import { personalInfo, typingRoles } from '../../data/portfolio';

const typeSequence = typingRoles.flatMap(r => [r, 2200]);

export default function Hero() {
  const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden">
      {/* Background layers */}
      <ParticleBackground />
      <div className="absolute inset-0 bg-cyber-grid opacity-40" />
      <div className="absolute inset-0 bg-gradient-radial from-cyan-950/20 via-transparent to-transparent" />

      {/* Floating orbs */}
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.15, 0.25, 0.15] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-cyan-500/10 blur-3xl pointer-events-none"
      />
      <motion.div
        animate={{ scale: [1.2, 1, 1.2], opacity: [0.1, 0.2, 0.1] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-500/10 blur-3xl pointer-events-none"
      />

      {/* Main content */}
      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full mb-8 border border-cyan-500/20"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="font-mono text-xs text-emerald-400">Available for Internships & Opportunities</span>
        </motion.div>

        {/* Profile */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="relative w-32 h-32 mx-auto mb-8"
        >
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-cyan-500 via-teal-500 to-purple-500 animate-spin-slow p-[2px]">
            <div className="w-full h-full rounded-full bg-dark-bg flex items-center justify-center">
              <span className="font-display font-black text-5xl gradient-text">IA</span>
            </div>
          </div>
          {/* Orbit dots */}
          {[0, 1, 2].map(i => (
            <motion.div
              key={i}
              className="absolute inset-0"
              animate={{ rotate: 360 }}
              transition={{ duration: 4 + i * 2, repeat: Infinity, ease: 'linear', delay: i * 0.8 }}
              style={{ transformOrigin: 'center' }}
            >
              <div
                className="absolute w-2 h-2 rounded-full bg-cyan-400"
                style={{ top: -4, left: '50%', transform: 'translateX(-50%)' }}
              />
            </motion.div>
          ))}
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl font-black mb-3 tracking-tight"
        >
          <span className="gradient-text">Infant Akash</span>
          <span className="text-slate-100"> W</span>
        </motion.h1>

        {/* Typing */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="h-8 mb-8"
        >
          <TypeAnimation
            sequence={typeSequence}
            wrapper="span"
            speed={50}
            deletionSpeed={70}
            repeat={Infinity}
            className="font-mono text-lg sm:text-xl text-cyan-400"
          />
        </motion.div>

        {/* Bio */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="max-w-2xl mx-auto text-slate-400 text-base sm:text-lg leading-relaxed mb-10"
        >
          {personalInfo.bio}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          <motion.a
            href="/resume/W_INFANT_AKASH_Resume.pdf"
            download
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-primary flex items-center gap-2"
          >
            <FiDownload size={16} />
            Download CV
          </motion.a>
          <motion.button
            onClick={() => scrollTo('contact')}
            whileHover={{ scale: 1.04, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-ghost flex items-center gap-2"
          >
            <FiMessageSquare size={16} />
            Let's Talk
          </motion.button>
        </motion.div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
          className="flex justify-center gap-4"
        >
          {[
            { href: personalInfo.github, icon: FiGithub, label: 'GitHub', color: 'hover:text-white' },
            { href: personalInfo.linkedin, icon: FiLinkedin, label: 'LinkedIn', color: 'hover:text-blue-400' },
            { href: `mailto:${personalInfo.email}`, icon: FiMail, label: 'Email', color: 'hover:text-cyan-400' },
            { href: personalInfo.whatsapp, icon: FaWhatsapp, label: 'WhatsApp', color: 'hover:text-emerald-400' },
          ].map(({ href, icon: Icon, label, color }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              whileHover={{ scale: 1.15, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className={`w-11 h-11 glass rounded-xl flex items-center justify-center text-slate-400 ${color} transition-all duration-300 border border-white/5 hover:border-white/20`}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={() => scrollTo('about')}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ opacity: { delay: 1.5 }, y: { duration: 2, repeat: Infinity } }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-slate-500 hover:text-cyan-400 transition-colors"
        aria-label="Scroll down"
      >
        <span className="font-mono text-xs tracking-widest">SCROLL</span>
        <FiChevronDown size={20} />
      </motion.button>
    </section>
  );
}
