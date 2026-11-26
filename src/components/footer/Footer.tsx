import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Download } from 'lucide-react';

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="relative z-10 bg-[#0D0907]/75 border-t border-[#3D261C]/60 text-[#EFE6DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-display text-3xl font-semibold text-[#FAF6F0]">
              Nothing Before Coffee
            </Link>
            <p className="text-sm text-[#EFE6DA]/70 leading-relaxed max-w-sm">
              Founded in Jaipur in 2017—nothing comes before freshly brewed Chikmagalur &amp; Coorg Arabica, signature Shrappes, and welcoming neighborhood cafés.
            </p>
            <p className="text-xs text-[#E5B869]">
              Kudasan Gandhinagar · Siddhraj Z Square · 09:15 AM – 11:30 PM
            </p>
          </div>

          {/* Navigation Columns */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E5B869]">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EFE6DA]/75">
              <li><Link to="/menu" className="hover:text-[#FAF6F0] transition-colors">Café Menu</Link></li>
              <li><Link to="/about" className="hover:text-[#FAF6F0] transition-colors">Our Story</Link></li>
              <li><Link to="/stores" className="hover:text-[#FAF6F0] transition-colors">Store Locator</Link></li>
              <li><Link to="/stores/nothing-before-coffee-in-gandhinagar-69167" className="hover:text-[#FAF6F0] transition-colors">Gandhinagar Bar</Link></li>
              <li><Link to="/offers" className="hover:text-[#FAF6F0] transition-colors">Seasonal Highlights</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold tracking-wider text-[#E5B869]">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#EFE6DA]/75">
              <li><Link to="/contact" className="hover:text-[#FAF6F0] transition-colors">Contact Us</Link></li>
              <li><Link to="/faq" className="hover:text-[#FAF6F0] transition-colors">FAQ</Link></li>
              <li><Link to="/careers" className="hover:text-[#FAF6F0] transition-colors">Careers</Link></li>
              <li><Link to="/privacy" className="hover:text-[#FAF6F0] transition-colors">Privacy Policy</Link></li>
              <li><Link to="/terms" className="hover:text-[#FAF6F0] transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div className="lg:col-span-4 space-y-4">
            <h3 className="text-xs font-semibold tracking-wider text-[#E5B869]">
              Coffee Club Updates
            </h3>
            <p className="text-sm text-[#EFE6DA]/70">
              Hear about new Shrappe drops, seasonal Cloud drinks, and upcoming store openings.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2.5 p-3.5 rounded-lg bg-[#1A120E] border border-[#C68642]/50 text-sm text-[#E5B869]">
                <Check className="w-4 h-4 shrink-0" />
                <span>You are subscribed to Nothing Before Coffee updates.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    aria-label="Email address for newsletter"
                    className="flex-1 min-w-0 px-3.5 py-2.5 rounded-lg bg-[#1A120E] border border-[#3D261C] text-sm text-[#FAF6F0] placeholder:text-[#EFE6DA]/40 focus:outline-none focus:border-[#C68642]"
                  />
                  <button
                    type="submit"
                    aria-label="Subscribe"
                    className="px-4 py-2.5 rounded-lg bg-[#C68642] hover:bg-[#E5B869] text-[#0D0907] text-sm font-semibold transition-colors inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <span>Join</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
                {error && <p className="text-xs text-red-400">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-[#3D261C]/50 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#EFE6DA]/55">
          <p>© {new Date().getFullYear()} Nothing Before Coffee. All rights reserved.</p>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <span>Gandhinagar</span>
            <span>Ahmedabad</span>
            <span>Jaipur</span>
            <span>Udaipur</span>
            <span>New Delhi</span>
            <a
              href="/nothing-before-coffee-final.zip"
              download="nothing-before-coffee-final.zip"
              className="inline-flex items-center gap-1.5 text-[#E5B869] hover:text-[#FAF6F0] font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download Final ZIP</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

