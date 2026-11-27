import {Check} from 'lucide-react';
import {FormEvent, useState} from 'react';
import {LocaleDictionary, NavSectionId, ResidenceProfile} from '../data/harborluxContent';

interface ContactSectionProps {
  copy: LocaleDictionary['contact'];
  navCopy: LocaleDictionary['nav'];
  residences: ResidenceProfile[];
  onNavigate: (section: NavSectionId) => void;
}

export default function ContactSection({
  copy,
  navCopy,
  residences,
  onNavigate,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [suite, setSuite] = useState(residences[0]?.name ?? 'The Horizon Terrace');
  const [format, setFormat] = useState<'in-person' | 'virtual'>('in-person');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{name?: string; email?: string; message?: string}>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: {name?: string; email?: string; message?: string} = {};

    if (!fullName.trim()) {
      nextErrors.name = copy.form.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = copy.form.errors.email;
    }
    if (!message.trim()) {
      nextErrors.message = copy.form.errors.message;
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <footer id="talk-to-us" className="relative z-10 border-t border-white/10 bg-[#0D0A22] text-white">
      <div className="mx-auto max-w-[1200px] px-6 py-24 sm:px-10 lg:py-32">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
          {/* Salon Details */}
          <div className="flex flex-col justify-between gap-10 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-[0.18em] text-[#F2B8C0] uppercase">
                {copy.eyebrow}
              </p>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white [text-wrap:balance] sm:text-4xl">
                {copy.heading}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/75">{copy.subheading}</p>
            </div>

            <div className="space-y-4 border-t border-white/10 pt-8 text-sm">
              <p className="font-semibold tracking-wide text-white">{copy.salonTitle}</p>
              <p className="text-white/75">{copy.salonAddress}</p>
              <div className="flex flex-wrap items-center gap-2 text-white/65 tabular-nums">
                <span>{copy.salonHours}</span>
                <span aria-hidden="true">·</span>
                <span>{copy.salonPhone}</span>
              </div>
            </div>
          </div>

          {/* Validated Appointment Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-white/10 bg-[#141030] p-6 sm:p-10">
              {submitted ? (
                <div className="space-y-5 py-8 text-left">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B8C0] text-[#180F3C]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="text-2xl font-semibold text-white">{copy.form.successTitle}</h3>
                  <p className="max-w-md text-sm leading-relaxed text-white/75">
                    {copy.form.successBody}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setFullName('');
                      setEmail('');
                      setMessage('');
                    }}
                    className="inline-flex h-11 items-center rounded-full border border-white/20 px-5 text-sm font-medium text-white transition-colors hover:bg-white/10">
                    {copy.form.sendAnother}
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-name" className="block text-xs font-medium text-white/80">
                        {copy.form.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={copy.form.namePlaceholder}
                        className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/70 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#F2B8C0]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="contact-email" className="block text-xs font-medium text-white/80">
                        {copy.form.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={copy.form.emailPlaceholder}
                        className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/70 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#F2B8C0]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="contact-suite" className="block text-xs font-medium text-white/80">
                        {copy.form.suiteLabel}
                      </label>
                      <select
                        id="contact-suite"
                        value={suite}
                        onChange={(e) => setSuite(e.target.value)}
                        className="mt-2 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/70 px-4 text-sm text-white focus:border-[#F2B8C0] focus:outline-none">
                        {residences.map((item) => (
                          <option key={item.id} value={item.name} className="bg-[#141030]">
                            {item.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <span className="block text-xs font-medium text-white/80">
                        {copy.form.formatLabel}
                      </span>
                      <div className="mt-2 grid grid-cols-2 gap-2">
                        <button
                          type="button"
                          onClick={() => setFormat('in-person')}
                          className={`h-11 rounded-xl border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                            format === 'in-person'
                              ? 'border-white bg-white text-[#180F3C]'
                              : 'border-white/15 bg-[#0D0A22]/50 text-white/75 hover:text-white'
                          }`}>
                          {copy.form.formatInPerson}
                        </button>
                        <button
                          type="button"
                          onClick={() => setFormat('virtual')}
                          className={`h-11 rounded-xl border px-3 text-xs font-medium whitespace-nowrap transition-colors ${
                            format === 'virtual'
                              ? 'border-white bg-white text-[#180F3C]'
                              : 'border-white/15 bg-[#0D0A22]/50 text-white/75 hover:text-white'
                          }`}>
                          {copy.form.formatVirtual}
                        </button>
                      </div>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="contact-message" className="block text-xs font-medium text-white/80">
                      {copy.form.messageLabel}
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={copy.form.messagePlaceholder}
                      className="mt-2 w-full rounded-xl border border-white/15 bg-[#0D0A22]/70 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-[#F2B8C0]">{errors.message}</p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#F2B8C0] px-7 text-sm font-semibold text-[#180F3C] transition-all hover:-translate-y-[1px] hover:bg-[#F7C9D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:w-auto">
                    {copy.form.submit}
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        {/* Quiet Footer */}
        <div className="mt-20 flex flex-col gap-6 border-t border-white/10 pt-8 text-xs text-white/55 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-semibold tracking-[0.22em] text-white">HARBORLUX</span>
            <span aria-hidden="true">·</span>
            <span>{copy.footerNote}</span>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="text-white/70 transition-colors hover:text-white">
              {navCopy.home}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('firm')}
              className="text-white/70 transition-colors hover:text-white">
              {navCopy.firm}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('homes')}
              className="text-white/70 transition-colors hover:text-white">
              {navCopy.homes}
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
