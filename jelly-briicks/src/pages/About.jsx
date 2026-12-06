import { useState } from 'react';
import Journey from './Journey';
import Family from './Family';
import MarutiiGroup from '../components/MarutiiGroup';
import ShivShakthiModal from '../components/ShivShakthiModal';
import SeoHead, { SITE_URL } from '../components/SeoHead';

export default function About() {
  const [heritageModalOpen, setHeritageModalOpen] = useState(false);

  return (
    <div className="bg-[#080808] w-full flex flex-col overflow-x-clip">
      <SeoHead
        title="About Marutii Rocks & Jelly Briicks — Family Stone Heritage Since 1975 | Bengaluru"
        description="Discover the legacy of Marutii Rocks from Bhuj (1975) and Shiv Shakthi Stone Crusher (1998) to Jelly Briicks, Naavsoch Studio, and Antarr in Nelamangala, Bengaluru."
        keywords={[
          'Marutii Rocks Nelamangala',
          'Jelly Briicks founder Manoj Jayanthilal Parasiya',
          'Rohith Jayanthilal Parasiya Marutii Rocks',
          'Shiv Shakthi Stone Crusher Nelamangala',
          'Naavsoch Studio Bengaluru',
          'Antarr uPVC Windows Bengaluru',
        ]}
        path="/about"
        schema={[
          {
            '@type': 'BreadcrumbList',
            itemListElement: [
              { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
              { '@type': 'ListItem', position: 2, name: 'About Us', item: `${SITE_URL}/about` },
            ],
          },
          {
            '@type': 'AboutPage',
            name: 'About Marutii Rocks & Jelly Briicks',
            url: `${SITE_URL}/about`,
            about: { '@id': `${SITE_URL}/#organization` },
            description:
              'Three generations of stone quarrying, crushing, and hydraulic solid cement block manufacturing from Bhuj (1975) and Nelamangala, Bengaluru (1998–present).',
          },
        ]}
      />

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
