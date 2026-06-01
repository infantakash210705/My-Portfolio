import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart, FiArrowUp } from 'react-icons/fi';
import { FaWhatsapp } from 'react-icons/fa';
import { personalInfo } from '../../data/portfolio';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
];

const socials = [
  { icon: FiGithub, href: personalInfo.github, label: 'GitHub' },
  { icon: FiLinkedin, href: personalInfo.linkedin, label: 'LinkedIn' },
  { icon: FiMail, href: `mailto:${personalInfo.email}`, label: 'Email' },
  { icon: FaWhatsapp, href: personalInfo.whatsapp, label: 'WhatsApp' },
];

export default function Footer() {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  return (
    <footer className="relative bg-dark-surface/50 border-t border-white/5">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid md:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center">
                <span className="font-display font-black text-dark-bg text-sm">IA</span>
              </div>
              <span className="font-display font-bold text-lg gradient-text">Infant Akash W</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              B.Tech IT Student building at the intersection of full-stack development and cybersecurity.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-4">Quick Links</h4>
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map(link => (
                <a key={link.href} href={link.href}
                  onClick={e => { e.preventDefault(); document.querySelector(link.href)?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="text-slate-400 hover:text-cyan-400 text-sm font-body transition-colors">
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          {/* Connect */}
          <div>
            <h4 className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-4">Connect</h4>
            <div className="flex gap-2 mb-4">
              {socials.map(({ icon: Icon, href, label }) => (
                <motion.a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  aria-label={label} whileHover={{ y: -3 }} whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-400 hover:text-cyan-400 border border-white/5 hover:border-cyan-500/20 transition-all">
                  <Icon size={15} />
                </motion.a>
              ))}
            </div>
            <p className="text-slate-500 text-xs font-mono">{personalInfo.location}</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 border-t border-white/5">
          <p className="text-slate-500 text-xs font-mono flex items-center gap-1.5">
            © 2025 Infant Akash W • Built with <FiHeart className="text-rose-500" size={12} /> using React & Tailwind CSS
          </p>
          <motion.button
            onClick={scrollTop}
            whileHover={{ y: -3, scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center gap-2 text-slate-500 hover:text-cyan-400 text-xs font-mono transition-colors"
          >
            Back to top <FiArrowUp size={13} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
}
