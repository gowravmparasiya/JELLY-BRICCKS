import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [focused, setFocused] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('success');
  };

  const inputClass = (field) =>
    `w-full bg-transparent border-b py-4 text-white font-light text-base focus:outline-none transition-all duration-300 placeholder:text-white/20 ${focused === field ? 'border-jelly-rust' : 'border-white/[0.1] hover:border-white/20'}`;

  return (
    <div className="bg-[#080808] text-white min-h-screen pt-24">

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-8">GET IN TOUCH</div>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9 }}
            className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6"
          >
            Build with the<br /><span className="italic text-jelly-rust">right material.</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-lg text-white/40 font-light leading-relaxed"
          >
            Enquire about our products and let us support your next project.
          </motion.p>
        </div>
      </section>

      {/* Form + Info */}
      <section className="px-8 md:px-20 py-24">
        <div className="flex flex-col lg:flex-row gap-24">

          {/* Form */}
          <div className="lg:w-2/3">
            {status === 'success' ? (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                className="glass rounded-2xl p-16 text-center"
              >
                <div className="text-6xl mb-6 text-jelly-rust">✓</div>
                <h3 className="font-display text-4xl text-white mb-4">Thank you.</h3>
                <p className="text-white/40 font-light">Our team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Name *</label>
                    <input required type="text" placeholder="Your full name" onFocus={() => setFocused('name')} onBlur={() => setFocused('')} className={inputClass('name')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Company</label>
                    <input type="text" placeholder="Your company" onFocus={() => setFocused('company')} onBlur={() => setFocused('')} className={inputClass('company')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Phone *</label>
                    <input required type="tel" placeholder="+91 XXXXX XXXXX" onFocus={() => setFocused('phone')} onBlur={() => setFocused('')} className={inputClass('phone')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Email</label>
                    <input type="email" placeholder="you@example.com" onFocus={() => setFocused('email')} onBlur={() => setFocused('')} className={inputClass('email')} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Location / Site</label>
                  <input type="text" placeholder="Project site location" onFocus={() => setFocused('location')} onBlur={() => setFocused('')} className={inputClass('location')} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Product Interested In</label>
                    <select onFocus={() => setFocused('product')} onBlur={() => setFocused('')}
                      className={`${inputClass('product')} appearance-none bg-[#080808]`}
                    >
                      <option value="">Select a product…</option>
                      <option>Solid Cement Bricks</option>
                      <option>AAC Blocks</option>
                      <option>Aggregates</option>
                      <option>M-Sand</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Quantity / Requirement</label>
                    <input type="text" placeholder="e.g. 5000 pieces" onFocus={() => setFocused('qty')} onBlur={() => setFocused('')} className={inputClass('qty')} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/30 font-bold uppercase mb-4">Message</label>
                  <textarea rows={4} placeholder="Tell us about your project…" onFocus={() => setFocused('msg')} onBlur={() => setFocused('')}
                    className={`${inputClass('msg')} resize-none`}
                  />
                </div>

                <button type="submit"
                  className="px-14 py-5 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust"
                >
                  SUBMIT ENQUIRY
                </button>
              </motion.form>
            )}
          </div>

          {/* Studio Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="lg:w-1/3 flex flex-col gap-14"
          >
            <div>
              <h3 className="font-display text-3xl text-white mb-4">Corporate Studio<span className="text-jelly-rust">.</span></h3>
              <p className="text-white/40 font-light leading-loose text-sm">
                Jelly Briicks — Marutii Rocks<br />
                Nelamangala, Bengaluru Rural<br />
                Karnataka, India
              </p>
              <a href="mailto:jellybriicks@gmail.com" className="block mt-6 text-xs tracking-[0.15em] font-bold text-jelly-rust hover:text-white transition-colors uppercase">
                jellybriicks@gmail.com
              </a>
              <a href="tel:+919513001155" className="block mt-2 text-xs tracking-[0.15em] font-bold text-white/30 hover:text-jelly-rust transition-colors">
                +91 95130 01155
              </a>
            </div>

            <div>
              <h3 className="font-display text-3xl text-white mb-4">Location<span className="text-jelly-rust">.</span></h3>
              <a
                href="https://maps.app.goo.gl/qWEMxWeKxUnFuATQ6"
                target="_blank"
                rel="noopener noreferrer"
                className="block group"
              >
                <div className="relative w-full aspect-video rounded-xl overflow-hidden border border-white/[0.06] group-hover:border-jelly-rust/40 transition-colors mb-3">
                  <iframe
                    title="Jelly Briicks Location"
                    src="https://maps.google.com/maps?q=Nelamangala,Bengaluru&t=&z=13&ie=UTF8&iwloc=&output=embed"
                    width="100%"
                    height="100%"
                    className="opacity-60 group-hover:opacity-90 transition-opacity"
                    style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg)' }}
                    loading="lazy"
                    allowFullScreen
                  />
                  <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-black/50 to-transparent" />
                  <div className="absolute bottom-3 left-3 text-[9px] tracking-[0.2em] font-bold text-white/60 uppercase">Open in Google Maps ↗</div>
                </div>
              </a>
            </div>

            <div>
              <h3 className="font-display text-xl text-white mb-5">Follow</h3>
              <a
                href="https://www.instagram.com/jellybriicks?utm_source=ig_web_button_share_sheet&stkn=ZDNlZDc0MzIxNw=="
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] tracking-[0.2em] font-bold text-white/25 hover:text-jelly-rust transition-colors uppercase"
              >
                INSTAGRAM
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
