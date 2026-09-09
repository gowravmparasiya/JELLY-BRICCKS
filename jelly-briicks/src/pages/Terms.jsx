import { motion } from 'framer-motion';
import SplitText from '../components/SplitText';

export default function Terms() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          LEGAL
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Terms of Service</SplitText>
        </h1>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none text-white/50 font-light text-sm space-y-6"
        >
          <p>By accessing or using the Marutii Rocks website and services, you agree to be bound by these Terms.</p>
          <h3 className="text-white font-display text-2xl pt-4">1. Product Specifications</h3>
          <p>All product specifications, testing data, and grade information provided on this website are for general informational purposes. Actual structural performance depends on proper handling, curing, and application by qualified engineering professionals.</p>
          <h3 className="text-white font-display text-2xl pt-4">2. Quotes and Delivery</h3>
          <p>Quotes provided through our enquiry form are estimates and subject to final confirmation based on delivery location, quantity, and current material costs.</p>
          <h3 className="text-white font-display text-2xl pt-4">3. Intellectual Property</h3>
          <p>All content, including photography, text, and logos, are the exclusive property of Marutii Rocks and the Parasiya family trust.</p>
        </motion.div>
      </div>
    </div>
  );
}
