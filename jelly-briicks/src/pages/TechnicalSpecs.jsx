import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import SplitText from '../components/SplitText';

export default function TechnicalSpecs() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <Helmet>
        <title>Technical Specifications | Jelly Briicks by Marutii Rocks</title>
        <meta
          name="description"
          content="Nominal specifications and verification records for Jelly Briicks solid cement bricks, solid cement blocks, aggregates, and construction sands."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          NOMINAL SPECS &amp; VERIFICATION
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Technical Specs</SplitText>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none text-white/65 font-light"
        >
          <p className="text-xl mb-8">
            Nominal commercial dimensions and manufacturing process records for our hydraulic-pressed solid cement bricks, solid cement blocks, aggregates, and sands. Batch test reports are available on request.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Solid Cement Bricks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Forming Method</span> <span className="text-white">Automatic Hydraulic Press</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Main Aggregate</span> <span className="text-white">Selected 6 mm &amp; Stone Dust</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Water Curing</span> <span className="text-white">15–21 Days (Conditions Dependent)</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Solid Cement Blocks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Forming Method</span> <span className="text-white">Automatic Hydraulic Press</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Nominal Sizes</span> <span className="text-white">400×200×100 / 150 / 200 mm</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Water Curing</span> <span className="text-white">15–21 Days (Conditions Dependent)</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Aggregates</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Available Fractions</span> <span className="text-white">6mm, 12mm, 20mm, 40mm</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Handling &amp; Grading</span> <span className="text-white">Specified Project Gradations</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Test Reports</span> <span className="text-white">Sieve &amp; Density on Request</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">M-Sand, P-Sand &amp; C-Sand</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>M-Sand</span> <span className="text-white">Concrete Mix Grade</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>P-Sand</span> <span className="text-white">Plastering Workability Grade</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>C-Sand</span> <span className="text-white">Concrete &amp; Masonry Grade</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
