import { useState } from 'react';
import Journey from './Journey';
import Family from './Family';
import MarutiiGroup from '../components/MarutiiGroup';
import ShivShakthiModal from '../components/ShivShakthiModal';
import SeoHead, { SITE_URL } from '../components/SeoHead';
import TaglineBanner from '../components/TaglineBanner';

export default function About() {
  const [heritageModalOpen, setHeritageModalOpen] = useState(false);

  return (
    <div className="bg-[#080808] w-full flex flex-col overflow-x-clip">
      <SeoHead
        title="About Marutii Rocks & Jelly Briicks — Family Stone Heritage Since 1975 | Nelamangala, Bengaluru & Bangalore"
        description="Discover the legacy of Marutii Rocks from Kutch Bhuj (1975) and Shiv Shakthi Stone Crusher (1998) to Magadi quarries, Jelly Briicks, and NAAVSOCH in Nelamangala, Bengaluru / Bangalore."
        keywords={[
          'Marutii Rocks Nelamangala',
          'Jelly Briicks Nelamangala Bengaluru Bangalore',
          'Magadi quarry granite stone supplier',
          'Jelly Briicks founder Manoj Jayanthilal Parasiya',
          'Rohith Jayanthilal Parasiya Marutii Rocks',
          'Shiv Shakthi Stone Crusher Nelamangala',
          'NAAVSOCH',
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
              'Three generations of stone quarrying in Magadi and crushing plus hydraulic solid cement block manufacturing in Nelamangala, Bengaluru from Kutch Bhuj (1975) to present.',
          },
        ]}
      />

      {/* Journey section */}
      <Journey onOpenHeritage={() => setHeritageModalOpen(true)} />

      {/* Family timeline section */}
      <Family onOpenHeritage={() => setHeritageModalOpen(true)} />

      {/* Marutii Rocks overview & owned brands */}
      <MarutiiGroup />

      {/* Tailored About Page Tagline Banner */}
      <TaglineBanner
        tagline="Three generations of stone craft. Fifty years of integrity. Built from Magadi to Bengaluru."
        brandMark="JELLY BRIICKS"
        brandSub="MARUTII ROCKS HERITAGE."
      />

      {/* Shiv Shakthi Stone Crusher (Est. 1998) Interactive Modal */}
      <ShivShakthiModal isOpen={heritageModalOpen} onClose={() => setHeritageModalOpen(false)} />
    </div>
  );
}
