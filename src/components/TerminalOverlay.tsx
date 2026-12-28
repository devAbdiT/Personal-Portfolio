import { useState, useEffect, useRef, ReactNode, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Terminal as TerminalIcon, X } from 'lucide-react';
import { useAudio } from '../contexts/AudioContext';
import { projects } from '../data/projects';

type CommandRecord = {
  command: string;
  output: ReactNode;
};

export function TerminalOverlay() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<CommandRecord[]>([
    { command: '', output: 'SYSTEM INITIALIZED. TYPE "help" FOR COMMANDS.' }
  ]);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const { playTerminalKey, playTerminalOpen, toggleSound, soundEnabled } = useAudio();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Close on Escape
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
        return;
      }
      // Toggle on ~ or ` or Ctrl+K or Cmd+K
      if (
        e.key === '`' ||
        e.key === '~' ||
        ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')
      ) {
        e.preventDefault();
        setIsOpen(prev => {
          const next = !prev;
          if (next) playTerminalOpen();
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, playTerminalOpen]);

  useEffect(() => {
    if (isOpen) {
      playTerminalOpen();
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen, playTerminalOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history, isOpen]);

  const handleCommand = (e: FormEvent) => {
    e.preventDefault();
    const cmd = input.trim();
    const lowerCmd = cmd.toLowerCase();
    setInput('');

    if (!cmd) return;

    let output: ReactNode = '';

    if (lowerCmd === 'open' || lowerCmd.startsWith('open ')) {
      const target = lowerCmd.replace(/^open\s*/, '').trim();
      if (!target) {
        output = (
          <div className="flex flex-col gap-1 mt-1 text-slate-300">
            <span>Usage: <span className="text-primary-400">open &lt;project&gt;</span></span>
            <span className="text-slate-400">
              Available: {projects.map((p) => p.slug).join(', ')}
            </span>
          </div>
        );
      } else {
        const match = projects.find(
          (p) =>
            p.slug === target ||
            p.shortTitle.toLowerCase() === target ||
            p.title.toLowerCase().includes(target)
        );
        if (match) {
          document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
          window.dispatchEvent(new CustomEvent('open-project-details', { detail: { slug: match.slug } }));
          setIsOpen(false);
          output = `Opening details for ${match.title}...`;
        } else {
          output = (
            <span>
              Project not found: <span className="text-rose-400">{target}</span>. Try:{' '}
              {projects.map((p) => p.slug).join(', ')}.
            </span>
          );
        }
      }
      setHistory(prev => [...prev, { command: cmd, output }]);
      return;
    }

    switch (lowerCmd) {
      case 'help':
        output = (
          <div className="flex flex-col gap-1 mt-1 text-slate-300">
            <span>Available commands:</span>
            <span>  <span className="text-primary-400">help</span>           - Show this message</span>
            <span>  <span className="text-primary-400">whoami</span>         - Display user info</span>
            <span>  <span className="text-primary-400">projects</span>       - List projects and scroll to section</span>
            <span>  <span className="text-primary-400">open &lt;project&gt;</span> - Open a project details modal</span>
            <span>  <span className="text-primary-400">skills</span>         - Navigate to Skills</span>
            <span>  <span className="text-primary-400">experience</span>     - Navigate to Experience</span>
            <span>  <span className="text-primary-400">contact</span>        - Navigate to Contact</span>
            <span>  <span className="text-primary-400">resume</span>         - View / download resume</span>
            <span>  <span className="text-primary-400">intro</span>          - Replay cinematic intro animation</span>
            <span>  <span className="text-primary-400">sound</span>          - Toggle Cyber audio engine (or "mute" / "unmute")</span>
            <span>  <span className="text-primary-400">clear</span>          - Clear terminal</span>
            <span>  <span className="text-primary-400">exit</span>           - Close terminal</span>
          </div>
        );
        break;
      case 'sound':
      case 'audio':
        toggleSound();
        output = `Cyber audio engine ${!soundEnabled ? 'ENABLED' : 'MUTED'}.`;
        break;
      case 'mute':
        if (soundEnabled) toggleSound();
        output = 'Cyber audio engine MUTED.';
        break;
      case 'unmute':
        if (!soundEnabled) toggleSound();
        output = 'Cyber audio engine ENABLED.';
        break;
      case 'intro':
      case 'replay':
        setIsOpen(false);
        sessionStorage.removeItem('portfolio_intro_seen');
        window.dispatchEvent(new Event('replay-intro'));
        output = 'Replaying cinematic intro...';
        break;
      case 'clear':
        setHistory([]);
        return;
      case 'exit':
        setIsOpen(false);
        return;
      case 'whoami':
        output = 'Abdi Tadesse — Full-Stack Developer. Loc: Addis Abeba, Ethiopia.';
        break;
      case 'resume':
      case 'cv':
        window.open('/Abdi_Tadesse_FullStack_Resume.pdf', '_blank', 'noopener,noreferrer');
        output = 'Opening Abdi_Tadesse_FullStack_Resume.pdf...';
        break;
      case 'projects':
        output = (
          <div className="flex flex-col gap-1 mt-1 text-slate-300">
            <span>Projects (run <span className="text-primary-400">open &lt;slug&gt;</span> for details):</span>
            {projects.map((p) => (
              <span key={p.slug}>
                {'  '}
                <span className="text-primary-400">{p.slug.padEnd(14, ' ')}</span>
                <span className="text-slate-400">[{p.category}] {p.shortTitle}</span>
              </span>
            ))}
          </div>
        );
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        break;
      case 'skills':
      case 'contact':
      case 'experience':
        document.getElementById(lowerCmd)?.scrollIntoView({ behavior: 'smooth' });
        setIsOpen(false);
        output = `Navigating to ${lowerCmd}...`;
        break;
      case 'sudo':
        output = 'Permission denied. This incident will be reported.';
        break;
      case 'date':
        output = new Date().toString();
        break;
      default:
        if (lowerCmd.startsWith('echo ')) {
          output = cmd.substring(5);
        } else {
          output = `Command not found: ${cmd}. Type "help" for a list of commands.`;
        }
    }

    setHistory(prev => [...prev, { command: cmd, output }]);
  };

  return (
    <>
      {/* Visible button to open the terminal on desktop and mobile */}
      <div className="fixed sm:bottom-38 sm:right-6 top-4 right-36 sm:top-auto z-50">
        <motion.button
          type="button"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen(true)}
          title="Open interactive terminal (~ or Ctrl+K)"
          aria-label="Open interactive terminal"
          className="w-12 h-12 rounded-full bg-slate-900 border border-white/10 hover:border-primary-500/60 text-primary-400 hover:text-primary-300 flex items-center justify-center transition-all shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-pointer"
        >
          <TerminalIcon size={18} />
        </motion.button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Interactive terminal"
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-md"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsOpen(false);
            }}
          >
            <div className="w-full max-w-2xl bg-slate-950/95 border border-slate-700/60 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex flex-col font-mono text-sm relative">
              
              {/* Terminal Header */}
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-900/50">
                <div className="flex items-center gap-2 text-slate-400">
                  <TerminalIcon size={16} />
                  <span className="text-xs tracking-wider">abdi@portfolio:~</span>
                </div>
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close terminal"
                  className="text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Terminal Body */}
              <div
                className="p-4 h-[50vh] max-h-[400px] overflow-y-auto text-slate-300 flex flex-col gap-2"
                onClick={() => inputRef.current?.focus()}
              >
                {history.map((record, idx) => (
                  <div key={idx} className="flex flex-col gap-1">
                    {record.command && (
                      <div className="flex gap-2">
                        <span className="text-emerald-400">➜</span>
                        <span className="text-secondary-400">~</span>
                        <span className="text-slate-200">{record.command}</span>
                      </div>
                    )}
                    <div className="text-slate-400 pl-4">{record.output}</div>
                  </div>
                ))}
                
                {/* Input Line */}
                <form onSubmit={handleCommand} className="flex gap-2 mt-2">
                  <span className="text-emerald-400">➜</span>
                  <span className="text-secondary-400">~</span>
                  <input
                    ref={inputRef}
                    type="text"
                    aria-label="Terminal command input"
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={e => {
                      if (e.key !== 'Enter') playTerminalKey();
                    }}
                    className="flex-1 bg-transparent border-none outline-none text-slate-200 caret-primary-400"
                    spellCheck="false"
                    autoComplete="off"
                  />
                </form>
                <div ref={bottomRef} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
