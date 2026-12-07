import React, { useState, useEffect } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolio';

const COOLDOWN_SECONDS = 60;
const COOLDOWN_STORAGE_KEY = 'contact_last_submit_at';

const DISPOSABLE_EMAIL_DOMAINS = new Set([
  'mailinator.com',
  'yopmail.com',
  'tempmail.com',
  'temp-mail.org',
  'guerrillamail.com',
  '10minutemail.com',
  'throwawaymail.com',
  'trashmail.com',
  'sharklasers.com',
  'getnada.com',
  'dispostable.com',
  'fakeinbox.com',
  'maildrop.cc',
  'mintemail.com',
]);

const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

async function verifyEmailDomainHasMX(domain: string): Promise<boolean> {
  try {
    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 4000);
    const res = await fetch(
      `https://cloudflare-dns.com/dns-query?name=${encodeURIComponent(domain)}&type=MX`,
      {
        headers: { Accept: 'application/dns-json' },
        signal: controller.signal,
      }
    );
    window.clearTimeout(timeoutId);

    if (!res.ok) return true; // Graceful fallback if DNS service is unreachable
    const data = (await res.json()) as { Status?: number; Answer?: unknown[] };
    return data.Status === 0 && Array.isArray(data.Answer) && data.Answer.length > 0;
  } catch {
    return true; // Graceful fallback on network/timeout error
  }
}

function getRemainingCooldown(): number {
  try {
    const raw = localStorage.getItem(COOLDOWN_STORAGE_KEY);
    if (!raw) return 0;
    const elapsedSec = Math.floor((Date.now() - Number(raw)) / 1000);
    return Math.max(0, COOLDOWN_SECONDS - elapsedSec);
  } catch {
    return 0;
  }
}

export const Contact: React.FC = () => {
  const { personal } = portfolioData;
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [cooldownLeft, setCooldownLeft] = useState<number>(() => getRemainingCooldown());

  useEffect(() => {
    if (cooldownLeft <= 0) return;
    const timer = window.setInterval(() => {
      setCooldownLeft(getRemainingCooldown());
    }, 1000);
    return () => window.clearInterval(timer);
  }, [cooldownLeft]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    const remaining = getRemainingCooldown();
    if (remaining > 0) {
      setCooldownLeft(remaining);
      setError(`Please wait ${remaining}s before sending another message.`);
      return;
    }

    const form = e.currentTarget;
    const formData = new FormData(form);
    const name = String(formData.get('name') ?? '').trim();
    const email = String(formData.get('email') ?? '').trim().toLowerCase();
    const subject = String(formData.get('subject') ?? '').trim();
    const message = String(formData.get('message') ?? '').trim();

    if (name.length < 2) {
      setError('Please enter your name (at least 2 characters).');
      return;
    }
    if (!EMAIL_REGEX.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }

    const domain = email.split('@')[1];
    if (DISPOSABLE_EMAIL_DOMAINS.has(domain)) {
      setError('Disposable or temporary email addresses are not allowed.');
      return;
    }

    if (subject.length < 3) {
      setError('Subject must be at least 3 characters.');
      return;
    }
    if (message.length < 10) {
      setError('Message must be at least 10 characters.');
      return;
    }

    setLoading(true);

    try {
      const hasMX = await verifyEmailDomainHasMX(domain);
      if (!hasMX) {
        setError(`Email domain "${domain}" does not appear to accept emails.`);
        return;
      }

      formData.append('access_key', '423fa575-efa3-4e2a-98c2-f69c994a932a');

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });
      const data = await response.json();

      if (response.ok && data.success) {
        try {
          localStorage.setItem(COOLDOWN_STORAGE_KEY, String(Date.now()));
        } catch {
          // Ignore storage errors in restricted contexts
        }
        setCooldownLeft(COOLDOWN_SECONDS);
        setSubmitted(true);
        form.reset();
      } else {
        setError(data.message || 'Failed to send message. Please try again.');
      }
    } catch {
      setError('Network error. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="py-20 border-t border-neutral-200 dark:border-neutral-900 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto text-center space-y-4">
        <h2 className="text-xs font-semibold tracking-widest text-neutral-900 dark:text-white uppercase">Contact</h2>
        <h3 className="text-3xl font-bold tracking-tight text-neutral-900 dark:text-white">Get In Touch</h3>
      </div>

      <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h4 className="text-xl font-bold text-neutral-900 dark:text-white">Let's Work Together</h4>
          <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed">
            I'm always open to discussing new projects, technical challenges, or full-time opportunities.
            Feel free to reach out directly through email or the contact form.
          </p>

          <div className="space-y-4 pt-2">
            <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 text-sm">
              <div className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-transparent">
                <Mail className="w-4 h-4" />
              </div>
              <a href={`mailto:${personal.email}`} className="hover:text-neutral-900 dark:hover:text-white transition-colors break-all">
                {personal.email}
              </a>
            </div>

            <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 text-sm">
              <div className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-transparent">
                <Phone className="w-4 h-4" />
              </div>
              <span>{personal.phone}</span>
            </div>

            <div className="flex items-center gap-3 text-neutral-700 dark:text-neutral-300 text-sm">
              <div className="p-2.5 rounded-lg bg-neutral-100 dark:bg-neutral-900 text-neutral-900 dark:text-white border border-neutral-200 dark:border-transparent">
                <MapPin className="w-4 h-4" />
              </div>
              <span>{personal.location}</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800/80 p-6 sm:p-8">
          {submitted ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-3 py-12">
              <CheckCircle2 className="w-12 h-12 text-neutral-900 dark:text-white" />
              <h5 className="text-lg font-bold text-neutral-900 dark:text-white">Thank you!</h5>
              <p className="text-sm text-neutral-600 dark:text-neutral-400">Your message has been recorded. I'll get back to you shortly.</p>
              <button
                onClick={() => setSubmitted(false)}
                className="mt-4 px-4 py-2 text-xs font-semibold rounded-lg bg-neutral-200 dark:bg-neutral-900 text-neutral-800 dark:text-neutral-300 hover:text-neutral-900 dark:hover:text-white"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <input type="checkbox" name="botcheck" className="hidden" />
              <div>
                <label htmlFor="contact-name" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1">Your Name</label>
                <input
                  id="contact-name"
                  type="text"
                  name="name"
                  required
                  placeholder="your name"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-white text-base sm:text-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1">Your Email</label>
                <input
                  id="contact-email"
                  type="email"
                  name="email"
                  required
                  placeholder="your email"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-white text-base sm:text-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1">Subject</label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  required
                  placeholder="Project Inquiry"
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-white text-base sm:text-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-xs font-medium text-neutral-600 dark:text-neutral-400 mb-1">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  required
                  placeholder="Hello, I'd like to talk about..."
                  className="w-full px-3.5 py-2.5 rounded-lg bg-white dark:bg-neutral-900 border border-neutral-300 dark:border-neutral-800 text-neutral-900 dark:text-white text-base sm:text-sm placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-neutral-900 dark:focus:border-white transition-colors resize-none"
                ></textarea>
              </div>

              {error && (
                <p role="alert" className="text-xs text-red-500 dark:text-red-400">{error}</p>
              )}

              <button
                type="submit"
                disabled={loading || cooldownLeft > 0}
                className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-neutral-900 hover:bg-neutral-700 dark:bg-white dark:hover:bg-neutral-200 disabled:opacity-60 disabled:cursor-not-allowed text-white dark:text-neutral-900 text-sm font-semibold transition-colors shadow-sm"
              >
                <Send className="w-4 h-4" />
                {loading
                  ? 'Sending...'
                  : cooldownLeft > 0
                    ? `Wait ${cooldownLeft}s`
                    : 'Send Message'}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
