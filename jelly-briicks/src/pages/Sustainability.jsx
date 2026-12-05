import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import SplitText from '../components/SplitText';

export default function Sustainability() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <Helmet>
        <title>Sustainability | Jelly Briicks by Marutii Rocks</title>
        <meta
          name="description"
          content="Closed-loop water recycling, zero river sand depletion, and mist-cured solid cement masonry at Jelly Briicks by Marutii Rocks."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          ENVIRONMENT &amp; FUTURE
        </div>
        <h1 className="font-display text-5xl md:text-7xl mb-12">
          <SplitText>Sustainability</SplitText>
        </h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="prose prose-invert prose-lg max-w-none text-white/65 font-light"
        >
          <p className="text-xl mb-8 leading-relaxed">
            At Jelly Briicks by Marutii Rocks, environmental responsibility is built into every material line. From closed-loop sand washing to eliminating river sand mining, our operations protect local ecosystems while raising concrete quality.
          </p>

          <div className="space-y-12 mt-16">
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">Closed-Loop Water Recycling</h3>
              <p className="text-sm leading-relaxed">
                Our hydro-cyclone M-Sand and P-Sand washing plants filter and recirculate wash water in a closed loop, minimizing freshwater draw per tonne produced.
              </p>
            </div>
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">0% Riverbed Depletion</h3>
              <p className="text-sm leading-relaxed">
                Hydro-cyclone washed manufactured sand replaces river sand across both structural RCC concrete and exterior plastering without disturbing riverbanks.
              </p>
            </div>
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">Cold-Compacted Blocks Without Kiln Firing</h3>
              <p className="text-sm leading-relaxed">
                Our solid cement bricks and solid cement blocks are vibro-compacted from crushed granite and mist-cured in humidity chambers, avoiding clay topsoil excavation and coal kiln emissions.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
