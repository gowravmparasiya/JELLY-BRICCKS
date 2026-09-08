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
      
      <section className="px-12 py-24 max-w-[1000px] mx-auto">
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

        <motion.form 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          onSubmit={handleSubmit} 
          className="space-y-12"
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
      </section>
    </div>
  );
}
