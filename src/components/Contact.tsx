import { Mail, MapPin, Github, Linkedin, Check, Copy, Send, Loader2, AlertCircle, CheckCircle2 } from 'lucide-react';
import { FormEvent, useState } from 'react';

type FormStatus = 'idle' | 'loading' | 'success' | 'error';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined) ||
  'https://formspree.io/f/mgaydvyn';

export function Contact() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('abditadesse89@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Please enter your name.';
    if (!email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim()) {
      next.message = 'Please enter a message.';
    } else if (message.trim().length < 10) {
      next.message = 'Message must be at least 10 characters.';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    if (!CONTACT_ENDPOINT) {
      setStatus('error');
      setStatusMessage(
        'The email service is not configured yet. Please email abditadesse89@gmail.com directly.'
      );
      return;
    }

    setStatus('loading');
    setStatusMessage('');

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as {
          errors?: Array<{ message?: string }>;
        } | null;
        const apiError = data?.errors
          ?.map((err) => err.message)
          .filter(Boolean)
          .join(' ');
        throw new Error(apiError || 'Request failed');
      }

      setStatus('success');
      setStatusMessage("Thanks for reaching out! Your message has been sent.");
      setName('');
      setEmail('');
      setMessage('');
      setErrors({});
    } catch (err) {
      setStatus('error');
      const fallback =
        'Something went wrong while sending your message. Please try again or email abditadesse89@gmail.com directly.';
      setStatusMessage(err instanceof Error && err.message !== 'Request failed' ? err.message : fallback);
    }
  };

  return (
    <section id="contact" className="min-h-screen py-24 px-6 relative flex items-center justify-center">
      <div className="max-w-4xl mx-auto w-full flex flex-col items-center text-center perspective-1000">

        <h2 className="text-4xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-br from-primary-400 to-secondary-500 mb-4">
          Let's Connect
        </h2>
        <p className="text-slate-400 text-lg max-w-xl mb-12">
          I'm open to full-stack internships and junior developer roles. Feel free to reach out if you'd like to discuss an opportunity or a project.
        </p>

        <div className="w-full grid grid-cols-1 lg:grid-cols-5 gap-6 text-left">
          {/* Contact Info Card */}
          <div className="lg:col-span-2 bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between gap-6">
            <div className="flex flex-col gap-4">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="group w-full flex items-center justify-between p-4 rounded-2xl bg-slate-950/50 border border-slate-800 hover:border-primary-500/50 transition-colors duration-300 cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-800/80 border border-primary-500/30 flex items-center justify-center text-primary-400">
                    <Mail size={18} strokeWidth={1.5} />
                  </div>
                  <div className="text-left min-w-0">
                    <p className="text-[11px] uppercase font-mono tracking-widest text-slate-400">Email</p>
                    <p className="text-slate-200 text-sm truncate group-hover:text-primary-300 transition-colors">
                      abditadesse89@gmail.com
                    </p>
                  </div>
                </div>
                <div className="shrink-0 ml-2">
                  {copied ? (
                    <span className="flex items-center gap-1 text-xs font-mono text-emerald-400">
                      <Check size={14} />
                    </span>
                  ) : (
                    <Copy size={14} className="text-slate-400 group-hover:text-primary-400 transition-colors" />
                  )}
                </div>
              </button>

              <div className="flex items-center gap-3 p-4 rounded-2xl bg-slate-950/50 border border-slate-800">
                <div className="w-10 h-10 shrink-0 rounded-xl bg-slate-800/80 border border-secondary-500/30 flex items-center justify-center text-secondary-400">
                  <MapPin size={18} strokeWidth={1.5} />
                </div>
                <div className="text-left">
                  <p className="text-[11px] uppercase font-mono tracking-widest text-slate-400">Location</p>
                  <p className="text-slate-200 text-sm">Addis Abeba, Ethiopia</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex flex-col sm:flex-row lg:flex-col gap-3">
              <a
                href="https://github.com/devAbdiT/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 hover:text-primary-300 hover:border-primary-500/50 transition-colors duration-300 text-sm font-medium"
              >
                <Github size={18} /> GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/abdi-tadesse-914a33372/"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-slate-950/50 border border-slate-800 text-slate-200 hover:text-secondary-300 hover:border-secondary-500/50 transition-colors duration-300 text-sm font-medium"
              >
                <Linkedin size={18} /> LinkedIn
              </a>
            </div>
          </div>

          {/* Contact Form Card */}
          <form
            onSubmit={handleSubmit}
            action={CONTACT_ENDPOINT}
            method="POST"
            noValidate
            className="lg:col-span-3 bg-slate-900/60 backdrop-blur-xl p-6 sm:p-8 rounded-3xl border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col gap-5"
          >
            {/* Formspree honeypot field for basic spam filtering */}
            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
            <div>
              <label htmlFor="contact-name" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                }}
                placeholder="Your name"
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors text-sm"
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={13} /> {errors.name}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-email" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                }}
                placeholder="you@example.com"
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors text-sm"
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={13} /> {errors.email}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="contact-message" className="block text-xs font-mono uppercase tracking-wider text-slate-300 mb-2">
                Message
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Tell me about the role, internship, or project..."
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                className="w-full px-4 py-3 rounded-xl bg-slate-950/70 border border-slate-700 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-primary-400 focus:ring-1 focus:ring-primary-400 transition-colors text-sm resize-y"
              />
              {errors.message && (
                <p id="contact-message-error" className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
                  <AlertCircle size={13} /> {errors.message}
                </p>
              )}
            </div>

            {status === 'success' && (
              <div role="status" className="flex items-start gap-2 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-sm">
                <CheckCircle2 size={18} className="shrink-0 mt-0.5" />
                <span>{statusMessage}</span>
              </div>
            )}

            {status === 'error' && (
              <div role="alert" className="flex items-start gap-2 p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-sm">
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
                <span>{statusMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="mt-1 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-primary-500 hover:bg-primary-400 disabled:opacity-60 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm transition-colors shadow-[0_0_15px_rgba(var(--primary-glow),0.4)] cursor-pointer"
            >
              {status === 'loading' ? (
                <>
                  <Loader2 size={16} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={16} /> Send Message
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </section>
  );
}
