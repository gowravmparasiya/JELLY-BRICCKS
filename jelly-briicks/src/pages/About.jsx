import { useState } from 'react';
import Journey from './Journey';
import Family from './Family';
import MarutiiGroup from '../components/MarutiiGroup';
import ShivShakthiModal from '../components/ShivShakthiModal';
import { Helmet } from 'react-helmet-async';

export default function About() {
  const [heritageModalOpen, setHeritageModalOpen] = useState(false);

  return (
    <div className="bg-[#080808] w-full flex flex-col overflow-x-clip">
      <Helmet>
        <title>About Us | The Journey & Family</title>
        <meta name="description" content="Discover the legacy of Marutii Rocks. A family's relationship with stone spanning half a century and three generations, from Bhuj to Bengaluru." />
      </Helmet>

      {/* Journey section */}
      <Journey onOpenHeritage={() => setHeritageModalOpen(true)} />

      {/* Family timeline section */}
      <Family onOpenHeritage={() => setHeritageModalOpen(true)} />

      {/* Marutii Rocks overview & owned brands */}
      <MarutiiGroup />

      {/* Shiv Shakthi Stone Crusher (Est. 1998) Interactive Modal */}
      <ShivShakthiModal isOpen={heritageModalOpen} onClose={() => setHeritageModalOpen(false)} />
    </div>
  );
}
