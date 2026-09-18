import { useState } from 'react';
import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';
import Magnetic from '../components/Magnetic';
import { Helmet } from 'react-helmet-async';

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
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 font-body">
      <Helmet>
        <title>Contact Us | Jelly Briicks</title>
        <meta name="description" content="Get in touch with the Marutii Rocks team in Bengaluru for project inquiries, aggregate orders, and product details." />
      </Helmet>

      {/* Hero */}
      <section className="px-8 md:px-20 py-24 border-b border-white/[0.06] relative overflow-hidden">
        <div className="absolute inset-0 bg-orb-rust-top opacity-50 pointer-events-none" />
        <div className="relative max-w-3xl">
          <div className="text-[10px] tracking-[0.3em] text-white/25 font-bold uppercase mb-8">GET IN TOUCH</div>
          <h1 className="font-display text-6xl md:text-8xl text-white leading-[1.05] mb-6">
            <SplitText>Build with the</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.15}>right material.</SplitText>
            </span>
          </h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
            className="text-lg text-white/60 font-light leading-relaxed"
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
                <p className="text-white/60 font-light">Our team will contact you within 24 hours.</p>
              </motion.div>
            ) : (
              <motion.form onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
                className="space-y-12"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Name *</label>
                    <input required type="text" placeholder="Your full name" onFocus={() => setFocused('name')} onBlur={() => setFocused('')} className={inputClass('name')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Company</label>
                    <input type="text" placeholder="Your company" onFocus={() => setFocused('company')} onBlur={() => setFocused('')} className={inputClass('company')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Phone *</label>
                    <input required type="tel" placeholder="+91 XXXXX XXXXX" onFocus={() => setFocused('phone')} onBlur={() => setFocused('')} className={inputClass('phone')} />
                  </div>
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Email</label>
                    <input type="email" placeholder="you@example.com" onFocus={() => setFocused('email')} onBlur={() => setFocused('')} className={inputClass('email')} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Location / Site</label>
                  <input type="text" placeholder="Project site location" onFocus={() => setFocused('location')} onBlur={() => setFocused('')} className={inputClass('location')} />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                  <div>
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Product Interested In</label>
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
                    <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Quantity / Requirement</label>
                    <input type="text" placeholder="e.g. 5000 pieces" onFocus={() => setFocused('qty')} onBlur={() => setFocused('')} className={inputClass('qty')} />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] tracking-[0.25em] text-white/50 font-bold uppercase mb-4">Message</label>
                  <textarea rows={4} placeholder="Tell us about your project…" onFocus={() => setFocused('msg')} onBlur={() => setFocused('')}
                    className={`${inputClass('msg')} resize-none`}
                  />
                </div>

                <Magnetic>
                  <button type="submit"
                    className="px-14 py-5 bg-jelly-rust text-white text-[11px] font-bold tracking-[0.25em] uppercase hover:bg-white hover:text-black transition-all duration-300 glow-rust"
                  >
                    SUBMIT ENQUIRY
                  </button>
                </Magnetic>
              </motion.form>
            )}
          </div>

          {/* Studio Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}
            className="lg:w-1/3 flex flex-col gap-14"
          >
            <div>
              <h3 className="font-display text-3xl text-white mb-4">Corporate Studio<span className="text-jelly-rust">.</span></h3>
              <p className="text-white/60 font-light leading-loose text-sm">
                Jelly Briicks — Marutii Rocks<br />
                Nelamangala, Bengaluru Rural<br />
                Karnataka, India
              </p>
              <a href="mailto:jellybriicks@gmail.com" className="block mt-6 text-xs tracking-[0.15em] font-bold text-jelly-rust hover:text-white transition-colors uppercase">
                jellybriicks@gmail.com
              </a>
              <a href="tel:+919513001155" className="block mt-2 text-xs tracking-[0.15em] font-bold text-white/50 hover:text-jelly-rust transition-colors">
                +91 95130 01155
              </a>
              <a
                href="https://wa.me/917892881650"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-xs tracking-[0.15em] font-bold text-white/50 hover:text-green-400 transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WHATSAPP US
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
