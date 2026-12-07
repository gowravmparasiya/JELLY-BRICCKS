import SeoHead, { SITE_URL } from '../components/SeoHead';
import SplitText from '../components/SplitText';
import PlantSimulator from '../components/PlantSimulator';

export default function Simulator() {
  return (
    <div className="bg-[#080808] text-white min-h-[100dvh] pt-24 pb-20 font-body overflow-x-clip">
      <SeoHead
        title="Interactive Plant & Crusher Process Simulator | Nelamangala, Bengaluru — Jelly Briicks"
        description="Operate the interactive Crusher Line and Block Manufacturing Line simulator at Jelly Briicks by Marutii Rocks in Nelamangala, Bengaluru (quarried in Magadi)."
        keywords={[
          'Jelly Briicks Nelamangala plant',
          'stone crusher plant simulator Nelamangala Bengaluru',
          'block manufacturing process simulator',
          'M-Sand VSI crushing circuit',
        ]}
        path="/simulator"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'Plant Simulator', item: `${SITE_URL}/simulator` },
            ],
          },
        ]}
      />

      <section className="px-6 md:px-20 pt-14 pb-6 border-b border-white/[0.06]">
        <div className="max-w-4xl">
          <div className="text-[10px] tracking-[0.3em] text-jelly-rust font-bold uppercase mb-5">
            PLANT OPERATIONS SIMULATOR · MARUTII ROCKS &amp; JELLY BRIICKS
          </div>
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl text-white leading-[1.06] mb-5">
            <SplitText>Interactive Plant</SplitText>
            <br />
            <span className="italic text-jelly-rust">
              <SplitText delay={0.1}>Simulator.</SplitText>
            </span>
          </h1>
          <p className="text-sm sm:text-base text-white/60 font-light max-w-2xl leading-relaxed">
            Explore every station across our 7-stage hard-rock Quarry &amp; Crusher Line and our automated Hydro-Pressed Block Manufacturing Line.
          </p>
        </div>
      </section>

      <PlantSimulator />
    </div>
  );
}
