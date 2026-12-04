import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import SplitText from '../components/SplitText';

export default function Terms() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <Helmet>
        <title>Terms of Service | Jelly Briicks by Marutii Rocks</title>
        <meta
          name="description"
          content="Terms of service, product specification notices, and commercial enquiry terms for Jelly Briicks by Marutii Rocks."
        />
      </Helmet>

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
          className="prose prose-invert prose-lg max-w-none text-white/65 font-light text-sm space-y-6"
        >
          <p>
            By accessing or using the Jelly Briicks by Marutii Rocks website and enquiry services, you agree to be bound by these Terms.
          </p>
          <h3 className="text-white font-display text-2xl pt-4">1. Product Specifications</h3>
          <p>
            All product specifications, testing data, and grade information provided on this website are for general informational purposes. Actual structural performance depends on proper site handling, mix design, curing, and application by qualified engineering professionals.
          </p>
          <h3 className="text-white font-display text-2xl pt-4">2. Quotes and Delivery</h3>
          <p>
            Quotes requested through our guided enquiry form are preliminary estimates and remain subject to final confirmation based on delivery location, tonnage/unit volume, and dispatch schedules.
          </p>
          <h3 className="text-white font-display text-2xl pt-4">3. Intellectual Property</h3>
          <p>
            All content, including archival photography, product specifications, text, and brand marks, are the exclusive property of Marutii Rocks and Jelly Briicks.
          </p>
        </motion.div>
      </div>
    </div>
  );
}
