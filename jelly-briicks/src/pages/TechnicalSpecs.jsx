import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';

export default function TechnicalSpecs() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <SeoHead
        title="Technical Specifications & Nominal Sizing | Jelly Briicks Bengaluru"
        description="Nominal commercial dimensions (400×200×100/150/200 mm Solid Cement Blocks ~6 N/mm² approx., 600×200 mm AAC Blocks), aggregate sieve fractions, and sand grades from Marutii Rocks."
        keywords={[
          'solid cement block dimensions mm',
          '400x200x150 solid cement block specs',
          'AAC block sizes 600x200 mm',
          'crushed aggregate sieve sizes 6mm 12mm 20mm 40mm',
          'M-Sand P-Sand C-Sand nominal specifications',
        ]}
        path="/technical-specs"
        schema={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Technical Specifications', item: `${SITE_URL}/technical-specs` },
          ],
        }}
      />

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
            Nominal commercial dimensions and manufacturing process records for our hydro-pressed solid cement blocks, AAC blocks, aggregates, and sands. Batch test reports are available on request.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-14">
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
                  <span>Compressive Strength</span> <span className="text-white">~6 N/mm² (Approx.)</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Curing Protocol</span> <span className="text-white">Normal Open Water Curing (15–21 Days)</span>
                </li>
              </ul>
            </div>

            <div className="glass p-8 rounded-2xl">
              <h3 className="text-white text-xl font-display mb-4">AAC Blocks</h3>
              <ul className="space-y-4 text-sm">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Block Type</span> <span className="text-white">Autoclaved Aerated Concrete</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Nominal Sizes</span> <span className="text-white">600×200×100 / 150 / 200 mm</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Recommended Joint</span> <span className="text-white">3–4 mm Block Adhesive</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>Key Advantage</span> <span className="text-white">Low Dead-Load &amp; Insulation</span>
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
                  <span>C-Sand</span> <span className="text-white">Concrete &amp; Bedding Grade</span>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
