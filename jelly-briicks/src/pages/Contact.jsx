import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Contact() {
  const [status, setStatus] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Thank you for your enquiry. Our team will contact you shortly.');
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <div className="bg-warm-white text-charcoal min-h-screen font-body pt-20">
      
      <section className="px-12 py-24 max-w-[1400px] mx-auto">
        <div className="text-xs tracking-[0.2em] text-charcoal/40 font-bold uppercase mb-16 text-center">
          CONTACT &mdash; GET IN TOUCH
        </div>
        
        <div className="text-center mb-24">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="font-display text-7xl text-charcoal leading-[1.1] mb-8"
          >
            Build with the right material<span className="text-jelly-rust">.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg text-charcoal/60 leading-relaxed font-light"
          >
            Enquire about our products and let us support your next project.
          </motion.p>
        </div>

        <div className="flex flex-col lg:flex-row gap-24">
          <motion.form 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            onSubmit={handleSubmit} 
            className="space-y-12 lg:w-2/3"
          >
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Name *</label>
                <input required type="text" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Company</label>
                <input type="text" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Phone *</label>
                <input required type="tel" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Email</label>
                <input type="email" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
              </motion.div>
            </div>
            
            <motion.div variants={itemVariants}>
              <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Location</label>
              <input type="text" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Product Interested In</label>
                <select className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg appearance-none rounded-none">
                  <option value="">Select a product...</option>
                  <option value="solid-cement-bricks">Solid Cement Bricks</option>
                  <option value="aac-blocks">AAC Blocks</option>
                  <option value="aggregates">Aggregates</option>
                  <option value="sand">Sand</option>
                </select>
              </motion.div>
              <motion.div variants={itemVariants}>
                <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Quantity / Requirement</label>
                <input type="text" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg" />
              </motion.div>
            </div>

            <motion.div variants={itemVariants}>
              <label className="block text-xs tracking-[0.2em] font-bold text-charcoal/60 uppercase mb-4">Message</label>
              <textarea rows="4" className="w-full p-4 border-b border-stone bg-transparent focus:outline-none focus:border-jelly-rust transition-colors text-lg resize-none"></textarea>
            </motion.div>

            <motion.div variants={itemVariants} className="pt-8">
              <button type="submit" className="w-full lg:w-auto px-16 py-6 border border-charcoal/20 text-charcoal tracking-[0.2em] font-bold uppercase text-xs hover:bg-charcoal hover:text-warm-white transition-all duration-300">
                SUBMIT ENQUIRY
              </button>
            </motion.div>

            {status && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-stone/20 border border-stone/30 text-charcoal/80 text-center font-display italic text-xl mt-8"
              >
                {status}
              </motion.div>
            )}
          </motion.form>

          {/* Studio & Plant Info */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:w-1/3 flex flex-col gap-12"
          >
            <div>
              <h3 className="font-display text-3xl text-charcoal mb-4">Corporate Studio<span className="text-jelly-rust">.</span></h3>
              <p className="text-charcoal/60 font-light leading-relaxed mb-6">
                124, 2nd Floor, Marutii Rocks Tower<br/>
                Residency Road, Bengaluru<br/>
                Karnataka, India 560025
              </p>
              <a href="mailto:info@marutiirocks.com" className="block text-sm tracking-[0.1em] font-bold text-jelly-rust hover:text-charcoal transition-colors mb-2">INFO@MARUTIIROCKS.COM</a>
              <a href="tel:+919876543210" className="block text-sm tracking-[0.1em] font-bold text-charcoal hover:text-jelly-rust transition-colors">+91 98765 43210</a>
            </div>

            <div>
              <h3 className="font-display text-3xl text-charcoal mb-4">Plant & Quarry<span className="text-jelly-rust">.</span></h3>
              <p className="text-charcoal/60 font-light leading-relaxed">
                Marutii Rocks Industrial Area<br/>
                Nelamangala Taluk<br/>
                Bengaluru Rural District 562123
              </p>
              <p className="text-charcoal/60 text-sm mt-4 italic">
                Visits by prior appointment only.
              </p>
            </div>

            <div>
              <h3 className="font-display text-xl text-charcoal mb-4">Social</h3>
              <div className="flex flex-col gap-2">
                <a href="#" className="text-sm font-bold tracking-[0.2em] text-charcoal/40 uppercase hover:text-jelly-rust transition-colors">INSTAGRAM</a>
                <a href="#" className="text-sm font-bold tracking-[0.2em] text-charcoal/40 uppercase hover:text-jelly-rust transition-colors">LINKEDIN</a>
                <a href="#" className="text-sm font-bold tracking-[0.2em] text-charcoal/40 uppercase hover:text-jelly-rust transition-colors">YOUTUBE</a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
