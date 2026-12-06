import { motion } from 'framer-motion';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';

export default function Sustainability() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] font-body pt-32 pb-24 px-8 md:px-20">
      <SeoHead
        title="Sustainable Quarrying & Water-Cured Manufacturing | Jelly Briicks by Marutii Rocks"
        description="Zero river sand dredging via manufactured M-Sand, cold hydraulic-press solid block forming, and natural 15–21 day open water curing at Marutii Rocks, Nelamangala."
        keywords={[
          'sustainable construction materials Bengaluru',
          'zero river dredging M-Sand Karnataka',
          'cold hydraulic press cement blocks',
          'water cured solid concrete blocks Nelamangala',
        ]}
        path="/sustainability"
        schema={{
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
            { '@type': 'ListItem', position: 2, name: 'Sustainability', item: `${SITE_URL}/sustainability` },
          ],
        }}
      />

      <div className="max-w-4xl mx-auto">
        <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-12">
          ENVIRONMENT &amp; RESPONSIBILITY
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
            At Jelly Briicks by Marutii Rocks, practical resource stewardship is built into our material manufacturing and supply — replacing river sand mining and coal-fired clay kilns with hydraulic-pressed blocks and crushed rock sands.
          </p>

          <div className="space-y-12 mt-16">
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">Crushed Construction Sand Over Riverbed Mining</h3>
              <p className="text-sm leading-relaxed">
                Crushed rock M-Sand, P-Sand, and C-Sand supply modern concrete mixes and plaster coats while avoiding ecological disruption to natural riverbanks.
              </p>
            </div>
            <div className="border-l-2 border-jelly-rust pl-6">
              <h3 className="text-white text-2xl font-display mb-3">Cold-Pressed Blocks Without Kiln Firing</h3>
              <p className="text-sm leading-relaxed">
                Our hydro-pressed solid cement blocks are formed on automatic hydraulic presses from 6 mm aggregates, stone dust, cement, and water — avoiding topsoil excavation and kiln coal emissions, followed by normal open water curing (15–21 days).
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
