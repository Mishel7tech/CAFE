import React, { useState } from 'react';
import { Mail, Phone, MapPin, Check, Send } from 'lucide-react';
import { PageMeta } from '../components/ui/PageMeta';
import { CAFE_STORES } from '../data/stores';

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    topic: 'General Inquiry',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const flagship = CAFE_STORES[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please include at least 10 characters in your message.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length === 0) {
      setSubmitted(true);
    }
  };

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Contact Us · Nothing Before Coffee"
        description="Reach out to Nothing Before Coffee for café feedback, catering inquiries, franchise partnerships, or Gandhinagar store queries."
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-3">
              <p className="text-xs font-medium text-[#E5B869]">
                Guest Concierge
              </p>
              <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
                We&rsquo;d Love to Hear From You
              </h1>
              <p className="text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
                Questions about our Gandhinagar café at Siddhraj Z Square, campus events, or partnership inquiries? Our hospitality team responds within one business day.
              </p>
            </div>

            <div className="space-y-4 pt-4 border-t border-[#3D261C]/60 text-sm">
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-[#E5B869] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#FAF6F0]">Concierge Email</p>
                  <a
                    href="mailto:connect@nothingbeforecoffee.com"
                    className="text-[#EFE6DA]/70 hover:text-[#E5B869]"
                  >
                    connect@nothingbeforecoffee.com
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-[#E5B869] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#FAF6F0]">Gandhinagar Kudasan Bar</p>
                  <a
                    href={`tel:${flagship.phone.replace(/\s+/g, '')}`}
                    className="text-[#EFE6DA]/70 hover:text-[#E5B869] tabular-nums"
                  >
                    {flagship.phone}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#E5B869] mt-1 shrink-0" />
                <div>
                  <p className="font-medium text-[#FAF6F0]">Gandhinagar Store</p>
                  <p className="text-[#EFE6DA]/70 leading-relaxed">
                    {flagship.address}, {flagship.pincode}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form */}
          <div className="lg:col-span-7 bg-[#140D09] border border-[#3D261C] rounded-xl p-6 sm:p-8">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-[#C68642]/20 text-[#E5B869] flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h2 className="font-display text-3xl font-semibold text-[#FAF6F0]">
                  Message Received
                </h2>
                <p className="text-sm text-[#EFE6DA]/75 max-w-md mx-auto">
                  Thank you, {form.name}. Our concierge desk has logged your {form.topic.toLowerCase()} note and will reply to {form.email}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setForm({
                      name: '',
                      email: '',
                      phone: '',
                      topic: 'General Inquiry',
                      message: '',
                    });
                  }}
                  className="px-5 py-2.5 rounded-lg border border-[#3D261C] text-xs font-semibold text-[#FAF6F0] hover:border-[#E5B869]"
                >
                  Send Another Message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#EFE6DA]/80 mb-1.5">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] focus:outline-none focus:border-[#C68642]"
                      placeholder="Your full name"
                    />
                    {errors.name && <p className="text-xs text-red-400 mt-1">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#EFE6DA]/80 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] focus:outline-none focus:border-[#C68642]"
                      placeholder="you@domain.com"
                    />
                    {errors.email && <p className="text-xs text-red-400 mt-1">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-[#EFE6DA]/80 mb-1.5">
                      Phone (Optional)
                    </label>
                    <input
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] focus:outline-none focus:border-[#C68642]"
                      placeholder="+91 91736 81037"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#EFE6DA]/80 mb-1.5">
                      Topic
                    </label>
                    <select
                      value={form.topic}
                      onChange={(e) => setForm({ ...form, topic: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] focus:outline-none focus:border-[#C68642]"
                    >
                      <option>General Inquiry</option>
                      <option>Event &amp; Espresso Bar Catering</option>
                      <option>Wholesale Roasted Beans</option>
                      <option>Store Feedback</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-[#EFE6DA]/80 mb-1.5">
                    Message
                  </label>
                  <textarea
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] focus:outline-none focus:border-[#C68642]"
                    placeholder="Tell us how we can help..."
                  />
                  {errors.message && (
                    <p className="text-xs text-red-400 mt-1">{errors.message}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-bold uppercase tracking-wider transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Message</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
