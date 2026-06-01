import { useState } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { FiSend, FiUser, FiMail, FiMessageSquare, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa';
import emailjs from '@emailjs/browser';
import { personalInfo } from '../../data/portfolio';

const socials = [
  { icon: FaGithub, label: 'GitHub', href: personalInfo.github, color: 'hover:text-white hover:border-white/30' },
  { icon: FaLinkedin, label: 'LinkedIn', href: personalInfo.linkedin, color: 'hover:text-blue-400 hover:border-blue-400/30' },
  { icon: FiMail, label: 'Email', href: `mailto:${personalInfo.email}`, color: 'hover:text-cyan-400 hover:border-cyan-400/30' },
  { icon: FaWhatsapp, label: 'WhatsApp', href: personalInfo.whatsapp, color: 'hover:text-emerald-400 hover:border-emerald-400/30' },
];

export default function Contact() {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.1 });
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState(null); // null | 'sending' | 'success' | 'error'

  const handleChange = e => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return;
    setStatus('sending');

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID || "service_yn7shnh";
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "template_208gzwa";
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (serviceId && templateId && publicKey) {
      try {
        await emailjs.send(
          serviceId,
          templateId,
          {
            name: form.name,
            email: form.email,
            title: form.subject || 'Portfolio Contact Form Submission',
            message: form.message,
          },
          publicKey
        );
        setStatus('success');
        setForm({ name: '', email: '', subject: '', message: '' });
      } catch (err) {
        console.error('EmailJS Error:', err);
        setStatus('error');
      }
    } else {
      // Graceful fallback for local development when keys are not configured yet
      console.warn(
        'EmailJS environment variables (VITE_EMAILJS_SERVICE_ID, VITE_EMAILJS_TEMPLATE_ID, VITE_EMAILJS_PUBLIC_KEY) are not set. Simulating form submission.'
      );
      await new Promise(r => setTimeout(r, 1500)); // simulate network delay
      setStatus('success');
      setForm({ name: '', email: '', subject: '', message: '' });
    }
    setTimeout(() => setStatus(null), 4000);
  };

  const inputClass = "w-full bg-dark-bg/50 border border-white/10 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 font-body text-sm focus:outline-none focus:border-cyan-500/60 focus:bg-dark-bg/80 transition-all";

  return (
    <section id="contact" className="py-24 relative" ref={ref}>
      <div className="absolute inset-0 bg-gradient-radial from-cyan-950/10 via-transparent to-transparent pointer-events-none" />
      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="text-center mb-16"
        >
          <span className="font-mono text-cyan-400 text-sm tracking-widest uppercase">Let's Connect</span>
          <h2 className="section-title mt-2">Get In <span className="gradient-text">Touch</span></h2>
          <p className="mt-4 text-slate-400 max-w-xl mx-auto">
            I'm always open to exciting opportunities, collaborations, or just a good tech conversation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Info */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2 }}
            className="space-y-8"
          >
            <div>
              <h3 className="font-display font-bold text-2xl text-slate-100 mb-4">Open to Opportunities</h3>
              <p className="text-slate-400 leading-relaxed">
                Whether you're looking for an intern, a collaborator on an open-source project, or just want to connect with a fellow tech enthusiast — I'd love to hear from you!
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-3">
              {[
                { icon: FiMail, label: 'Email', value: personalInfo.email, href: `mailto:${personalInfo.email}` },
                { icon: FiUser, label: 'Location', value: personalInfo.location, href: null },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 glass rounded-xl p-4 border border-white/5">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                    <Icon className="text-cyan-400" size={16} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-slate-500 uppercase">{label}</div>
                    {href ? (
                      <a href={href} className="text-slate-200 text-sm hover:text-cyan-400 transition-colors">{value}</a>
                    ) : (
                      <div className="text-slate-200 text-sm">{value}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>

            {/* Socials */}
            <div>
              <p className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-4">Find me on</p>
              <div className="flex gap-3">
                {socials.map(({ icon: Icon, label, href, color }) => (
                  <motion.a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    whileHover={{ scale: 1.1, y: -3 }}
                    whileTap={{ scale: 0.9 }}
                    className={`w-12 h-12 glass rounded-xl flex items-center justify-center text-slate-400 ${color} transition-all duration-300 border border-white/5`}
                  >
                    <Icon size={18} />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.3 }}
          >
            <form onSubmit={handleSubmit} className="glass rounded-2xl p-7 border border-white/5 space-y-4">
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="relative">
                  <FiUser className="absolute left-3 top-3.5 text-slate-500" size={14} />
                  <input
                    name="name" value={form.name} onChange={handleChange}
                    placeholder="Your Name" required
                    className={`${inputClass} pl-9`}
                  />
                </div>
                <div className="relative">
                  <FiMail className="absolute left-3 top-3.5 text-slate-500" size={14} />
                  <input
                    name="email" type="email" value={form.email} onChange={handleChange}
                    placeholder="Your Email" required
                    className={`${inputClass} pl-9`}
                  />
                </div>
              </div>
              <div className="relative">
                <FiMessageSquare className="absolute left-3 top-3.5 text-slate-500" size={14} />
                <input
                  name="subject" value={form.subject} onChange={handleChange}
                  placeholder="Subject"
                  className={`${inputClass} pl-9`}
                />
              </div>
              <textarea
                name="message" value={form.message} onChange={handleChange}
                placeholder="Your message..." rows={5} required
                className={`${inputClass} resize-none`}
              />

              {/* Status */}
              {status === 'success' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-emerald-400 text-sm font-mono bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-4 py-3">
                  <FiCheckCircle /> Message sent successfully!
                </motion.div>
              )}
              {status === 'error' && (
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2 text-red-400 text-sm font-mono bg-red-500/10 border border-red-500/20 rounded-xl px-4 py-3">
                  <FiAlertCircle /> Something went wrong. Try again.
                </motion.div>
              )}

              <motion.button
                type="submit"
                disabled={status === 'sending'}
                whileHover={status !== 'sending' ? { scale: 1.02, y: -1 } : {}}
                whileTap={status !== 'sending' ? { scale: 0.98 } : {}}
                className="w-full btn-primary flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'sending' ? (
                  <><span className="w-4 h-4 border-2 border-dark-bg/40 border-t-dark-bg rounded-full animate-spin" /> Sending...</>
                ) : (
                  <><FiSend size={15} /> Send Message</>
                )}
              </motion.button>

              <p className="text-center font-mono text-xs text-slate-600">
                Powered by EmailJS • Spam protected
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
