import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import About from './components/sections/About';
import Skills from './components/sections/Skills';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Education from './components/sections/Education';
import Certifications from './components/sections/Certifications';
import Achievements from './components/sections/Achievements';
import GitHub from './components/sections/GitHub';
import Contact from './components/sections/Contact';
import Chatbot from './components/chatbot/Chatbot';
import { ScrollProgress, BackToTop } from './components/ui/ScrollUtils';
import { Toaster } from 'react-hot-toast';

export default function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-slate-50 dark:bg-dark-bg text-slate-900 dark:text-slate-100 transition-colors duration-300">
        <ScrollProgress />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Projects />
          <Achievements />
          <Education />
          <Certifications />
          <GitHub />
          <Contact />
        </main>
        <Footer />
        <Chatbot />
        <BackToTop />
        <Toaster position="bottom-left" toastOptions={{
          style: { background: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', color: '#e2e8f0' }
        }} />
      </div>
    </ThemeProvider>
  );
}
