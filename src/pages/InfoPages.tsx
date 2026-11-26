import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronDown, Mail, MapPin } from 'lucide-react';
import { NBC_CAREER_TRACKS, FAQ_ITEMS } from '../data/brand';
import { PageMeta } from '../components/ui/PageMeta';

export const FaqPage: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="pt-28 pb-24 bg-transparent min-h-screen">
      <PageMeta
        title="Frequently Asked Questions · Nothing Before Coffee"
        description="Answers about Nothing Before Coffee Indian Arabica sourcing, signature Shrappes, Gandhinagar Kudasan hours, and vegetarian café menu."
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-10">
        <div>
          <p className="text-xs font-medium text-[#E5B869] mb-2">Support</p>
          <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
            Frequently Asked Questions
          </h1>
        </div>

        <div className="divide-y divide-[#3D261C]/70 border-y border-[#3D261C]/70 bg-[#140D09]/80 rounded-xl px-6">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div key={item.q} className="py-5">
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 text-left"
                >
                  <span className="font-display text-xl sm:text-2xl font-medium text-[#FAF6F0]">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#E5B869] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="mt-3 text-sm text-[#EFE6DA]/75 leading-relaxed">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const CareersPage: React.FC = () => (
  <div className="pt-28 pb-24 bg-transparent min-h-screen">
    <PageMeta
      title="Careers · Baristas & Café Hospitality · Nothing Before Coffee"
      description="Explore in-café roles and hospitality opportunities with Nothing Before Coffee across India."
    />
    <div className="max-w-5xl mx-auto px-4 sm:px-6 space-y-10">
      <div className="max-w-2xl space-y-3">
        <p className="text-xs font-medium text-[#E5B869]">Join Our Craft</p>
        <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#FAF6F0]">
          Careers at Nothing Before Coffee
        </h1>
        <p className="text-sm sm:text-base text-[#EFE6DA]/75 leading-relaxed">
          Passionate about freshly brewed coffee and neighborhood hospitality? Reach out to our team or visit your nearest Nothing Before Coffee store counter to inquire about active bar openings.
        </p>
      </div>

      <div className="space-y-4">
        {NBC_CAREER_TRACKS.map((track) => (
          <div
            key={track.id}
            className="p-6 rounded-xl bg-[#140D09]/85 border border-[#3D261C] flex flex-col sm:flex-row sm:items-center justify-between gap-5"
          >
            <div className="space-y-1.5">
              <p className="text-xs text-[#E5B869]">{track.area}</p>
              <h2 className="font-display text-2xl font-semibold text-[#FAF6F0]">
                {track.title}
              </h2>
              <p className="text-sm text-[#EFE6DA]/70 max-w-xl">{track.summary}</p>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Inquire via Concierge</span>
            </Link>
          </div>
        ))}
      </div>

      <div className="p-6 rounded-xl bg-[#1A120E]/90 border border-[#3D261C]/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#FAF6F0]">
            Apply directly at Kudasan, Gandhinagar or online
          </p>
          <p className="text-xs text-[#EFE6DA]/70">
            Email your resume to connect@nothingbeforecoffee.com or visit Shop No. 11, Siddhraj Z Square.
          </p>
        </div>
        <Link
          to="/stores/nothing-before-coffee-in-gandhinagar-69167"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#3D261C] hover:border-[#E5B869] text-xs font-medium text-[#FAF6F0] whitespace-nowrap shrink-0"
        >
          <MapPin className="w-3.5 h-3.5 text-[#E5B869]" />
          <span>Gandhinagar Bar Details</span>
        </Link>
      </div>
    </div>
  </div>
);

export const PrivacyPage: React.FC = () => (
  <div className="pt-28 pb-24 bg-transparent min-h-screen">
    <PageMeta
      title="Privacy Policy · Nothing Before Coffee"
      description="Privacy policy for Nothing Before Coffee café showcase."
    />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-sm text-[#EFE6DA]/80 leading-relaxed bg-[#140D09]/85 border border-[#3D261C]/70 rounded-xl p-8">
      <h1 className="font-display text-4xl font-semibold text-[#FAF6F0]">Privacy Policy</h1>
      <p>Effective Date: November 2026</p>
      <p>
        Nothing Before Coffee (NBC) respects your privacy. This website serves as an informational showcase of our cafés, beverages, food pairings, and store locations across India, with no online payment processing or stored payment credentials.
      </p>
      <p>
        Contact inquiries sent through our guest concierge page are used solely to respond to your message. For privacy questions, write to connect@nothingbeforecoffee.com.
      </p>
    </div>
  </div>
);

export const TermsPage: React.FC = () => (
  <div className="pt-28 pb-24 bg-transparent min-h-screen">
    <PageMeta
      title="Terms & Conditions · Nothing Before Coffee"
      description="Terms and conditions for Nothing Before Coffee."
    />
    <div className="max-w-3xl mx-auto px-4 sm:px-6 space-y-6 text-sm text-[#EFE6DA]/80 leading-relaxed bg-[#140D09]/85 border border-[#3D261C]/70 rounded-xl p-8">
      <h1 className="font-display text-4xl font-semibold text-[#FAF6F0]">
        Terms &amp; Conditions
      </h1>
      <p>Effective Date: November 2026</p>
      <p>
        In-café menu prices are displayed in Indian Rupees (INR) as a guide and may vary slightly across regional outlets or applicable GST rates. Seasonal items and regional menu pairings are subject to daily bar availability.
      </p>
      <p>
        Nothing Before Coffee — &ldquo;Nothing comes before coffee.&rdquo; Founded in Jaipur in 2017.
      </p>
    </div>
  </div>
);
