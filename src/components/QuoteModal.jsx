
import { useEffect, useRef, useState } from 'react';
import {
  X,
  HardHat,
  User,
  Mail,
  Building2,
  MessageSquare,
  CheckCircle2,
  ArrowRight,
  Phone,
} from './ConstructionIcons.jsx';

export default function QuoteModal({ open, onClose }) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    category: 'Commercial Construction',
    description: '',
  });

  const firstInput = useRef(null);

  useEffect(() => {
    if (!open) return undefined;

    firstInput.current?.focus();

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    window.addEventListener('keydown', onKeyDown);

    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  useEffect(() => {
    if (!open) {
      setSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        category: 'Commercial Construction',
        description: '',
      });
    }
  }, [open]);

  if (!open) return null;

  const handleChange = (event) => {
    setFormData({
      ...formData,
      [event.target.name]: event.target.value,
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    // Connect your backend/API here to save the quote request.
    console.log('Quote Request:', formData);

    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-slate-950/75 p-4 backdrop-blur-md"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="quote-modal-title"
        className="animate-modal relative my-auto flex max-h-[92vh] w-full max-w-2xl flex-col overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="relative overflow-hidden bg-[#101b27] px-6 py-7 text-white sm:px-8">
          <div className="absolute -right-12 -top-16 h-48 w-48 rounded-full border-[25px] border-amber-500/10" />
          <div className="absolute -bottom-20 right-28 h-40 w-40 rounded-full bg-amber-500/10 blur-2xl" />

          <div className="relative z-10 flex items-start justify-between gap-4">
            <div>
              <div className="mb-4 flex items-center gap-2">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-amber-500 text-slate-950">
                  <HardHat size={23} />
                </span>
                <span className="text-sm font-bold uppercase tracking-[3px] text-amber-400">
                  ApexStruct
                </span>
              </div>

              <h2
                id="quote-modal-title"
                className="text-2xl font-extrabold sm:text-3xl"
              >
                Request a Project Quote
              </h2>

              <p className="mt-2 max-w-md text-sm leading-6 text-slate-300">
                Tell us about your construction project. Our engineering
                team will get in touch to discuss your requirements.
              </p>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close quote modal"
              className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/20 text-white transition-all duration-300 hover:rotate-90 hover:border-amber-400 hover:bg-amber-500 hover:text-slate-950"
            >
              <X size={21} />
            </button>
          </div>

          <div className="absolute bottom-0 left-0 h-1 w-full bg-gradient-to-r from-amber-500 via-orange-400 to-amber-500" />
        </div>

        {/* Form / Success */}
        <div className="p-6 sm:p-8">
          {submitted ? (
            <div
              role="status"
              className="flex flex-col items-center py-10 text-center"
            >
              <div className="mb-5 grid h-20 w-20 place-items-center rounded-full bg-green-50 text-green-600">
                <CheckCircle2 size={48} />
              </div>

              <h3 className="text-2xl font-bold text-slate-900">
                Request Received!
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-slate-500">
                Thank you for contacting ApexStruct. Your project
                information has been captured in this demo.
                Connect the form to your backend to receive actual requests.
              </p>

              <button
                type="button"
                onClick={onClose}
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-3 font-bold text-slate-950 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400"
              >
                Close <ArrowRight size={18} />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-5">

              {/* Name and Email */}
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <User size={16} className="text-amber-500" />
                    Full Name *
                  </span>

                  <input
                    ref={firstInput}
                    required
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                  />
                </label>

                <label className="flex flex-col gap-2">
                  <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Mail size={16} className="text-amber-500" />
                    Work Email *
                  </span>

                  <input
                    required
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                  />
                </label>
              </div>

              {/* Phone */}
              <label className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Phone size={16} className="text-amber-500" />
                  Phone Number *
                </span>

                <input
                  required
                  name="phone"
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                  placeholder="+91 XXXXX XXXXX"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                />
              </label>

              {/* Project Category */}
              <label className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <Building2 size={16} className="text-amber-500" />
                  Project Category *
                </span>

                <select
                  name="category"
                  value={formData.category}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                >
                  <option>Commercial Construction</option>
                  <option>Residential Construction</option>
                  <option>Infrastructure Development</option>
                  <option>Renovation & Remodeling</option>
                  <option>Industrial Construction</option>
                  <option>Other Projects</option>
                </select>
              </label>

              {/* Project Description */}
              <label className="flex flex-col gap-2">
                <span className="flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <MessageSquare size={16} className="text-amber-500" />
                  Project Details
                </span>

                <textarea
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Tell us about your project, location, requirements..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-500/10"
                />
              </label>

              {/* Actions */}
              <div className="flex flex-col-reverse justify-end gap-3 border-t border-slate-100 pt-5 sm:flex-row">
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-xl border border-slate-200 px-6 py-3 text-sm font-bold text-slate-600 transition-all duration-300 hover:border-slate-400 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="group inline-flex items-center justify-center gap-3 rounded-xl bg-amber-500 px-7 py-3 text-sm font-bold text-slate-950 shadow-lg shadow-amber-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-amber-400 hover:shadow-amber-500/30"
                >
                  Submit Request
                  <ArrowRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  />
                </button>
              </div>

              <p className="text-center text-xs text-slate-400">
                Your project information will be used to respond to your inquiry.
              </p>
            </form>
          )}
        </div>
      </section>

      <style>{`
        @keyframes modalEnter {
          from {
            opacity: 0;
            transform: translateY(25px) scale(0.97);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .animate-modal {
          animation: modalEnter 0.35s ease-out both;
        }

        @media (prefers-reduced-motion: reduce) {
          .animate-modal {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}
