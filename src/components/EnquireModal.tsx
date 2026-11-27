import {Check, X} from 'lucide-react';
import {FormEvent, useEffect, useState} from 'react';
import {LocaleDictionary, ResidenceProfile} from '../data/harborluxContent';

interface EnquireModalProps {
  isOpen: boolean;
  initialSuite: string;
  modalCopy: LocaleDictionary['modal'];
  formCopy: LocaleDictionary['contact']['form'];
  residences: ResidenceProfile[];
  onClose: () => void;
}

export default function EnquireModal({
  isOpen,
  initialSuite,
  modalCopy,
  formCopy,
  residences,
  onClose,
}: EnquireModalProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [suite, setSuite] = useState(initialSuite);
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{name?: string; email?: string; message?: string}>({});
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setSuite(initialSuite);
  }, [initialSuite]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const nextErrors: {name?: string; email?: string; message?: string} = {};
    if (!fullName.trim()) {
      nextErrors.name = formCopy.errors.name;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrors.email = formCopy.errors.email;
    }
    if (!message.trim()) {
      nextErrors.message = formCopy.errors.message;
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  const resetAndClose = () => {
    setSubmitted(false);
    setErrors({});
    onClose();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="enquire-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div
        aria-hidden="true"
        onClick={resetAndClose}
        className="absolute inset-0 bg-[#0D0A22]/80 backdrop-blur-md"
      />

      <div className="relative z-10 w-full max-w-lg rounded-3xl border border-white/15 bg-[#141030] p-6 text-white shadow-2xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id="enquire-modal-title" className="text-2xl font-semibold tracking-tight">
              {modalCopy.title}
            </h2>
            <p className="mt-1.5 text-sm text-white/70">{modalCopy.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label={modalCopy.closeLabel}
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {submitted ? (
          <div className="mt-8 space-y-5 py-4">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F2B8C0] text-[#180F3C]">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-semibold">{formCopy.successTitle}</h3>
            <p className="text-sm leading-relaxed text-white/75">{formCopy.successBody}</p>
            <button
              type="button"
              onClick={resetAndClose}
              className="inline-flex h-11 items-center rounded-full bg-white px-6 text-sm font-semibold text-[#180F3C] transition-colors hover:bg-white/90">
              {modalCopy.closeLabel}
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
            <div>
              <label htmlFor="modal-name" className="block text-xs font-medium text-white/80">
                {formCopy.nameLabel}
              </label>
              <input
                id="modal-name"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={formCopy.namePlaceholder}
                className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/75 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
              />
              {errors.name && <p className="mt-1 text-xs text-[#F2B8C0]">{errors.name}</p>}
            </div>

            <div>
              <label htmlFor="modal-email" className="block text-xs font-medium text-white/80">
                {formCopy.emailLabel}
              </label>
              <input
                id="modal-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={formCopy.emailPlaceholder}
                className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/75 px-4 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
              />
              {errors.email && <p className="mt-1 text-xs text-[#F2B8C0]">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="modal-suite" className="block text-xs font-medium text-white/80">
                {formCopy.suiteLabel}
              </label>
              <select
                id="modal-suite"
                value={suite}
                onChange={(e) => setSuite(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-white/15 bg-[#0D0A22]/75 px-4 text-sm text-white focus:border-[#F2B8C0] focus:outline-none">
                {residences.map((item) => (
                  <option key={item.id} value={item.name} className="bg-[#141030]">
                    {item.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="modal-message" className="block text-xs font-medium text-white/80">
                {formCopy.messageLabel}
              </label>
              <textarea
                id="modal-message"
                rows={3}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={formCopy.messagePlaceholder}
                className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#0D0A22]/75 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[#F2B8C0] focus:outline-none"
              />
              {errors.message && <p className="mt-1 text-xs text-[#F2B8C0]">{errors.message}</p>}
            </div>

            <div className="pt-2">
              <button
                type="submit"
                className="inline-flex h-12 w-full items-center justify-center rounded-full bg-[#F2B8C0] px-7 text-sm font-semibold text-[#180F3C] transition-all hover:-translate-y-[1px] hover:bg-[#F7C9D0] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
                {formCopy.submit}
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
