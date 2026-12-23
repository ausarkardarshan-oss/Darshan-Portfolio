import { Check, Copy, ExternalLink, Loader2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState } from 'react';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { GitHubIcon, LinkedInIcon } from '../components/SocialIcons';
import { profileData } from '../data/profile';

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
  website: '',
};

export function ContactSection() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedDraft, setCopiedDraft] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a short subject.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
    if (statusMessage) setStatusMessage(null);
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(`[Portfolio] ${form.subject.trim()} — from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${form.name.trim()}\nReply-To: ${form.email.trim()}\n\nMessage:\n${form.message.trim()}`
    );
    return `mailto:${profileData.email}?subject=${subject}&body=${body}`;
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const buildDraftText = () =>
    `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\nSubject: ${form.subject.trim()}\n\n${form.message.trim()}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(buildDraftText());
      setCopiedDraft(true);
      setTimeout(() => setCopiedDraft(false), 2200);
    } catch {
      // Ignore clipboard failures
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusMessage({
        type: 'error',
        text: 'Please fix the highlighted fields before sending.',
      });
      return;
    }

    setSubmitting(true);
    setStatusMessage(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          subject: form.subject.trim(),
          message: form.message.trim(),
          website: form.website,
        }),
      });

      const data = await response.json().catch(() => ({}));

      if (response.ok && data?.ok) {
        setForm(initialForm);
        setErrors({});
        setStatusMessage({
          type: 'success',
          text: data.message || `Your message has been sent to ${profileData.email}. Thank you for reaching out!`,
        });
        return;
      }

      if (response.status === 400 && data?.error) {
        setStatusMessage({
          type: 'error',
          text: data.error,
        });
        return;
      }

      const fallbackReason =
        data?.error ||
        (response.status === 404
          ? 'Contact API endpoint (/api/contact) was not found in this environment. You can send via your email app or copy your message below.'
          : `Email delivery returned HTTP ${response.status}. You can send via your email app or copy your message below.`);

      setStatusMessage({
        type: 'fallback',
        text: fallbackReason,
      });
    } catch {
      setStatusMessage({
        type: 'fallback',
        text: 'Unable to reach the email endpoint right now. You can send directly via your email app or copy your message below.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Get In Touch"
          subtitle="Available for Full Stack Developer roles, software engineering internships, and collaborative development projects."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Direct Contact Info */}
          <Reveal className="lg:col-span-5">
            <div className="surface-card rounded-2xl p-6 sm:p-8 h-full flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  Direct Contact Information
                </h3>

                {/* Email Card */}
                <div
                  className="p-4 rounded-xl border flex items-start justify-between gap-3"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <Mail className="w-5 h-5 text-indigo-400 shrink-0 mt-0.5" />
                    <div className="min-w-0">
                      <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                        Email
                      </p>
                      <a
                        href={`mailto:${profileData.email}`}
                        className="text-sm font-semibold break-all hover:underline focus-ring rounded"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {profileData.email}
                      </a>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg border shrink-0 transition-colors hover:border-indigo-500/50 focus-ring cursor-pointer"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                      color: copiedEmail ? '#10b981' : 'var(--text-secondary)',
                    }}
                    aria-label="Copy email address"
                    title={copiedEmail ? 'Copied!' : 'Copy email'}
                  >
                    {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>

                {/* Phone Card */}
                <div
                  className="p-4 rounded-xl border flex items-start gap-3"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <Phone className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      Phone
                    </p>
                    <a
                      href={profileData.phoneHref}
                      className="text-sm font-semibold hover:underline focus-ring rounded"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {profileData.phone}
                    </a>
                  </div>
                </div>

                {/* Location Card */}
                <div
                  className="p-4 rounded-xl border flex items-start gap-3"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <MapPin className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wider" style={{ color: 'var(--text-muted)' }}>
                      Location
                    </p>
                    <p className="text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                      {profileData.location}
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Profiles */}
              <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                <p className="text-xs font-semibold uppercase tracking-wider mb-3" style={{ color: 'var(--text-muted)' }}>
                  Professional Profiles
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={profileData.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors hover:border-indigo-500/50 focus-ring"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <LinkedInIcon className="w-4 h-4 text-sky-400" />
                    <span>LinkedIn</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>

                  <a
                    href={profileData.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border transition-colors hover:border-indigo-500/50 focus-ring"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  >
                    <GitHubIcon className="w-4 h-4" />
                    <span>GitHub</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Contact Form powered by Brevo Serverless API + Mailto Fallback */}
          <Reveal delay={0.08} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="surface-card rounded-2xl p-6 sm:p-8 space-y-5"
            >
              <div>
                <h3 className="text-lg font-bold" style={{ color: 'var(--text-primary)' }}>
                  Send a Message
                </h3>
                <p className="mt-1 text-xs sm:text-sm" style={{ color: 'var(--text-muted)' }}>
                  Messages are delivered directly via Brevo with full input validation and an automatic email-client fallback.
                </p>
              </div>

              {/* Honeypot field for spam protection */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={handleChange}
                />
              </div>

              {statusMessage && (
                <div
                  role="status"
                  className="p-4 rounded-xl border text-sm leading-relaxed"
                  style={{
                    backgroundColor:
                      statusMessage.type === 'error'
                        ? 'rgba(244, 63, 94, 0.1)'
                        : statusMessage.type === 'fallback'
                          ? 'rgba(245, 158, 11, 0.1)'
                          : 'rgba(16, 185, 129, 0.1)',
                    borderColor:
                      statusMessage.type === 'error'
                        ? 'rgba(244, 63, 94, 0.35)'
                        : statusMessage.type === 'fallback'
                          ? 'rgba(245, 158, 11, 0.35)'
                          : 'rgba(16, 185, 129, 0.35)',
                    color:
                      statusMessage.type === 'error'
                        ? '#fb7185'
                        : statusMessage.type === 'fallback'
                          ? '#fbbf24'
                          : '#34d399',
                  }}
                >
                  <p>{statusMessage.text}</p>
                  {statusMessage.type === 'fallback' && (
                    <div className="mt-3 flex flex-wrap items-center gap-3">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold underline"
                      >
                        <Mail className="w-3.5 h-3.5" />
                        <span>Open in Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyDraft}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold underline cursor-pointer"
                      >
                        {copiedDraft ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        <span>{copiedDraft ? 'Message draft copied!' : 'Copy formatted message draft'}</span>
                      </button>
                    </div>
                  )}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Recruiter or Client Name"
                    aria-invalid={Boolean(errors.name)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm border focus-ring"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: errors.name ? '#f43f5e' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.name && <p className="mt-1 text-xs text-rose-400">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="name@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="w-full px-3.5 py-2.5 rounded-xl text-sm border focus-ring"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      borderColor: errors.email ? '#f43f5e' : 'var(--border-subtle)',
                      color: 'var(--text-primary)',
                    }}
                  />
                  {errors.email && <p className="mt-1 text-xs text-rose-400">{errors.email}</p>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Full Stack Developer Opportunity / Project Inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm border focus-ring"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: errors.subject ? '#f43f5e' : 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.subject && <p className="mt-1 text-xs text-rose-400">{errors.subject}</p>}
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Share role details, project requirements, or interview availability..."
                  aria-invalid={Boolean(errors.message)}
                  className="w-full px-3.5 py-2.5 rounded-xl text-sm border focus-ring resize-y"
                  style={{
                    backgroundColor: 'var(--bg-secondary)',
                    borderColor: errors.message ? '#f43f5e' : 'var(--border-subtle)',
                    color: 'var(--text-primary)',
                  }}
                />
                {errors.message && <p className="mt-1 text-xs text-rose-400">{errors.message}</p>}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-95 focus-ring cursor-pointer disabled:opacity-60"
                style={{ background: 'linear-gradient(135deg, #6366F1 0%, #06B6D4 100%)' }}
              >
                {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4" />}
                <span>{submitting ? 'Sending Message...' : 'Send Message'}</span>
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
