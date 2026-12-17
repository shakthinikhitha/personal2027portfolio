import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import SectionHeader from './SectionHeader';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection() {
  const { ref, isVisible } = useRevealOnScroll();
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [validatedSubmission, setValidatedSubmission] = useState(false);

  const validate = (values) => {
    const nextErrors = {};
    if (!values.fullName.trim() || values.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!values.email.trim() || !EMAIL_PATTERN.test(values.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!values.subject.trim() || values.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a brief subject (at least 3 characters).';
    }
    if (!values.message.trim() || values.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }
    return nextErrors;
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (validatedSubmission) {
      setValidatedSubmission(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validate(formData);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length === 0) {
      setValidatedSubmission(true);
    }
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    formData.subject || 'Portfolio Inquiry'
  )}&body=${encodeURIComponent(
    `Name: ${formData.fullName}\nEmail: ${formData.email}\n\n${formData.message}`
  )}`;

  return (
    <section
      id="contact"
      className="relative py-16 sm:py-24 bg-white border-t border-slate-200/70 overflow-hidden"
    >
      <div className="absolute inset-0 bg-grid-slate opacity-50 pointer-events-none" aria-hidden="true" />
      <div
        className="absolute bottom-0 left-0 w-96 h-96 rounded-full bg-electric/10 blur-3xl -translate-x-1/3 translate-y-1/3 pointer-events-none"
        aria-hidden="true"
      />

      <div
        ref={ref}
        className={`relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 reveal-section ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <SectionHeader
          eyebrow="Get in Touch"
          title="Contact &amp; Recruiter Inquiries"
          subtitle="Available for entry-level software developer roles, internships, and technical interviews."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
          {/* Contact Details Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/25 shadow-card">
              <div className="rounded-[15px] bg-surface-light/95 backdrop-blur-md p-6 sm:p-7 space-y-5">
                <h3 className="text-lg font-bold text-primary">Direct Contact Details</h3>

                <div className="space-y-4">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 hover:border-electric/45 shadow-sm hover:shadow-card transition-all group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-electric/15 text-primary group-hover:from-accent group-hover:to-rose-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                      <Mail className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Email
                      </p>
                      <p className="text-sm font-semibold text-primary break-all">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={PROFILE.phoneHref}
                    className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 hover:border-electric/45 shadow-sm hover:shadow-card transition-all group"
                  >
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-electric/15 text-primary group-hover:from-accent group-hover:to-rose-600 group-hover:text-white flex items-center justify-center shrink-0 transition-all">
                      <Phone className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Phone
                      </p>
                      <p className="text-sm font-semibold text-primary">{PROFILE.phone}</p>
                    </div>
                  </a>

                  <div className="flex items-start gap-3.5 p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-sm">
                    <span className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/10 to-electric/15 text-primary flex items-center justify-center shrink-0">
                      <MapPin className="w-5 h-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                        Location
                      </p>
                      <p className="text-sm font-semibold text-primary">{PROFILE.location}</p>
                    </div>
                  </div>
                </div>

                {/* Profiles & Resume */}
                <div className="pt-4 border-t border-slate-200 space-y-3">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Developer Profiles
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {PROFILE.githubUrl ? (
                      <a
                        href={PROFILE.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors"
                      >
                        <Github className="w-4 h-4" aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-dashed border-slate-300 text-xs font-medium text-muted">
                        <Github className="w-4 h-4 text-primary" aria-hidden="true" />
                        <span>GitHub URL Pending</span>
                      </div>
                    )}

                    {PROFILE.linkedinUrl ? (
                      <a
                        href={PROFILE.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-primary text-white text-sm font-semibold hover:bg-primary-light transition-colors"
                      >
                        <Linkedin className="w-4 h-4" aria-hidden="true" />
                        <span>LinkedIn</span>
                      </a>
                    ) : (
                      <div className="inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-white border border-dashed border-slate-300 text-xs font-medium text-muted">
                        <Linkedin className="w-4 h-4 text-primary" aria-hidden="true" />
                        <span>LinkedIn URL Pending</span>
                      </div>
                    )}
                  </div>

                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeFileName}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl bg-gradient-to-r from-accent to-rose-600 hover:from-rose-500 hover:to-accent text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5"
                  >
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span>Download Resume (PDF)</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Validated Contact Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl p-[1px] bg-gradient-to-br from-slate-200 via-white to-electric/25 shadow-card">
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-[15px] bg-surface-light/95 backdrop-blur-md p-6 sm:p-8 space-y-5"
              >
                <div>
                  <h3 className="text-lg font-bold text-primary">Send a Message</h3>
                  <p className="text-xs sm:text-sm text-muted mt-1">
                    All fields are validated before composing an inquiry email.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-primary mb-1.5"
                    >
                      Full Name <span className="text-accent">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={formData.fullName}
                      onChange={handleChange}
                      placeholder="e.g., Ananya Sharma"
                      aria-invalid={Boolean(errors.fullName)}
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                        errors.fullName
                          ? 'border-accent focus:ring-accent/25'
                          : 'border-slate-300 focus:border-electric focus:ring-electric/20'
                      }`}
                    />
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-primary mb-1.5"
                    >
                      Email Address <span className="text-accent">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="recruiter@company.com"
                      aria-invalid={Boolean(errors.email)}
                      className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                        errors.email
                          ? 'border-accent focus:ring-accent/25'
                          : 'border-slate-300 focus:border-electric focus:ring-electric/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-primary mb-1.5"
                  >
                    Subject <span className="text-accent">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Interview Opportunity / Software Developer Role"
                    aria-invalid={Boolean(errors.subject)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors ${
                      errors.subject
                        ? 'border-accent focus:ring-accent/25'
                        : 'border-slate-300 focus:border-electric focus:ring-electric/20'
                    }`}
                  />
                  {errors.subject && (
                    <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.subject}</span>
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-primary mb-1.5"
                  >
                    Message <span className="text-accent">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share role details, interview availability, or questions about my projects..."
                    aria-invalid={Boolean(errors.message)}
                    className={`w-full px-4 py-2.5 rounded-xl bg-white border text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 transition-colors resize-y ${
                      errors.message
                        ? 'border-accent focus:ring-accent/25'
                        : 'border-slate-300 focus:border-electric focus:ring-electric/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs text-accent flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.message}</span>
                    </p>
                  )}
                </div>

                {validatedSubmission && (
                  <div
                    role="status"
                    className="p-4 rounded-xl bg-primary/5 border border-primary/20 text-sm text-primary space-y-2.5"
                  >
                    <div className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="w-5 h-5 text-accent shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-semibold">
                          Form validated — ready to send via your email app
                        </p>
                        <p className="text-xs text-slate-700 mt-1">
                          No backend email service is connected on this static site, so your message has not been transmitted automatically. Click below to open your email client with these details pre-filled, or email{' '}
                          <a
                            href={`mailto:${PROFILE.email}`}
                            className="font-semibold text-accent underline"
                          >
                            {PROFILE.email}
                          </a>{' '}
                          directly.
                        </p>
                      </div>
                    </div>
                    <div>
                      <a
                        href={mailtoHref}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-accent hover:bg-accent-hover text-white text-xs font-semibold transition-colors"
                      >
                        <Mail className="w-4 h-4" aria-hidden="true" />
                        <span>Open in Email Client</span>
                      </a>
                    </div>
                  </div>
                )}

                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-primary to-electric hover:from-primary-light hover:to-electric text-white text-sm font-semibold shadow-sm transition-all duration-200 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
                >
                  <Send className="w-4 h-4 text-rose-300" aria-hidden="true" />
                  <span>Validate &amp; Compose Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
