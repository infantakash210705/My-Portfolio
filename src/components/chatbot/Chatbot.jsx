import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiX, FiSend, FiMinimize2 } from 'react-icons/fi';
import { chatbotResponses } from '../../data/portfolio';

const quickQuestions = [
  { label: 'Who is Infant?', key: 'who is Infant' },
  { label: 'Technologies?', key: 'technologies' },
  { label: 'Show Projects', key: 'projects' },
  { label: 'Contact Info', key: 'contact' },
  { label: 'Career Goals', key: 'career goals' },
  { label: 'Cybersecurity?', key: 'cybersecurity' },
];

function getBotResponse(input) {
  const lower = input.toLowerCase();
  for (const [key, val] of Object.entries(chatbotResponses)) {
    if (key === 'default') continue;
    if (lower.includes(key)) return val;
  }
  if (lower.includes('resume') || lower.includes('download') || lower.includes('cv')) return chatbotResponses['resume'];
  if (lower.includes('project') || lower.includes('work') || lower.includes('built')) return chatbotResponses['projects'];
  if (lower.includes('skill') || lower.includes('tech') || lower.includes('know')) return chatbotResponses['technologies'];
  if (lower.includes('contact') || lower.includes('reach') || lower.includes('email')) return chatbotResponses['contact'];
  if (lower.includes('goal') || lower.includes('aspir') || lower.includes('career')) return chatbotResponses['career goals'];
  if (lower.includes('cyber') || lower.includes('security') || lower.includes('soc') || lower.includes('splunk')) return chatbotResponses['cybersecurity'];
  if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) return "Hi there! 👋 I'm Akash's AI Assistant. I can tell you about Akash's skills, projects, certifications, and more. What would you like to know?";
  return chatbotResponses['default'];
}

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { from: 'bot', text: "Hey! 👋 I'm **Infant AI Assistant**. Ask me anything about Infant Akash W's portfolio!", time: new Date() }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, typing]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(m => [...m, { from: 'user', text: msg, time: new Date() }]);
    setTyping(true);
    await new Promise(r => setTimeout(r, 700 + Math.random() * 600));
    setTyping(false);
    setMessages(m => [...m, { from: 'bot', text: getBotResponse(msg), time: new Date() }]);
  };

  const formatText = (text) => {
    return text.split('\n').map((line, i) => (
      <span key={i}>
        {line.replace(/\*\*(.*?)\*\*/g, '$1')}
        {i < text.split('\n').length - 1 && <br />}
      </span>
    ));
  };

  return (
    <>
      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen(o => !o)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.93 }}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-500 to-teal-500 text-dark-bg shadow-lg shadow-cyan-500/25 flex items-center justify-center"
        aria-label="AI Chat"
      >
        <AnimatePresence mode="wait">
          {open ? (
            <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <FiX size={22} />
            </motion.div>
          ) : (
            <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <FiMessageSquare size={22} />
            </motion.div>
          )}
        </AnimatePresence>
        {/* Pulse ring */}
        {!open && (
          <motion.div
            className="absolute inset-0 rounded-2xl border-2 border-cyan-400"
            animate={{ scale: [1, 1.3], opacity: [0.6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          />
        )}
      </motion.button>

      {/* Chat window */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-24 right-6 z-50 w-[min(360px,calc(100vw-3rem))] h-[500px] flex flex-col rounded-3xl overflow-hidden shadow-2xl shadow-black/40 border border-white/10"
            style={{ background: 'rgba(10,15,30,0.97)' }}
          >
            {/* Header */}
            <div className="flex items-center gap-3 px-5 py-4 bg-gradient-to-r from-cyan-900/40 to-teal-900/40 border-b border-white/5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-dark-bg font-display font-black text-sm">
                AI
              </div>
              <div>
                <div className="font-display font-bold text-slate-100 text-sm">Infant AI Assistant</div>
                <div className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="font-mono text-xs text-emerald-400">Online</span>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="ml-auto text-slate-500 hover:text-slate-300 transition-colors">
                <FiMinimize2 size={16} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scrollbar-hide">
              {messages.map((msg, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${msg.from === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm font-body leading-relaxed
                    ${msg.from === 'user'
                      ? 'bg-gradient-to-br from-cyan-600 to-teal-600 text-white rounded-br-sm'
                      : 'bg-dark-card border border-white/5 text-slate-200 rounded-bl-sm'
                    }`}
                  >
                    {formatText(msg.text)}
                  </div>
                </motion.div>
              ))}
              {typing && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                  <div className="bg-dark-card border border-white/5 rounded-2xl rounded-bl-sm px-4 py-3">
                    <div className="flex gap-1">
                      {[0, 1, 2].map(i => (
                        <motion.div key={i} className="w-1.5 h-1.5 rounded-full bg-cyan-400"
                          animate={{ y: [0, -5, 0] }} transition={{ delay: i * 0.15, duration: 0.6, repeat: Infinity }} />
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick questions */}
            <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto scrollbar-hide">
              {quickQuestions.map(q => (
                <motion.button
                  key={q.key}
                  onClick={() => send(q.label)}
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="shrink-0 px-3 py-1.5 glass rounded-full border border-cyan-500/20 text-xs font-mono text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500/40 transition-all"
                >
                  {q.label}
                </motion.button>
              ))}
            </div>

            {/* Input */}
            <div className="px-3 pb-4">
              <div className="flex gap-2 glass rounded-2xl border border-white/10 px-3 py-2">
                <input
                  value={input}
                  onChange={e => setInput(e.target.value)}
                  onKeyDown={e => e.key === 'Enter' && send()}
                  placeholder="Ask me anything..."
                  className="flex-1 bg-transparent text-sm text-slate-200 placeholder-slate-600 font-body focus:outline-none"
                />
                <motion.button
                  onClick={() => send()}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  disabled={!input.trim()}
                  className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-teal-500 flex items-center justify-center text-dark-bg disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  <FiSend size={13} />
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
