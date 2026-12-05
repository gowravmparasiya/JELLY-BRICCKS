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
          content="Engineering specifications and IS test benchmarks for Jelly Briicks solid cement bricks, AAC blocks, VSI granite aggregates, and washed M-Sand."
        />
      </Helmet>

      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          ENGINEERING DATA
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
            Detailed engineering specifications and testing benchmarks for our aggregates, solid cement bricks, AAC blocks, and washed sand.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Solid Cement Bricks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Compressive Strength</span> <span className="text-white">10+ N/mm²</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Water Absorption</span> <span className="text-white">&lt; 10%</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Dry Density</span> <span className="text-white">1,800 kg/m³</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">AAC Blocks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Dry Density</span> <span className="text-white">550–650 kg/m³</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Thermal Conductivity (k)</span> <span className="text-white">0.16 W/mK</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Fire Resistance</span> <span className="text-white">Up to 4 hours</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">VSI Granite Aggregates</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Available Fractions</span> <span className="text-white">6mm, 12mm, 20mm, 40mm</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Particle Geometry</span> <span className="text-white">Cubical VSI</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Application</span> <span className="text-white">M20–M40+ RCC &amp; Roads</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">Washed &amp; Crushed Sand</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>M-Sand Fineness Modulus</span> <span className="text-white">2.6–3.0 (Zone II)</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>P-Sand Fineness Modulus</span> <span className="text-white">1.5–2.5 (Zone IV)</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Silt Content</span> <span className="text-white">&lt; 2% (Hydro-cyclone)</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
