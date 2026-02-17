
import CommingSoon from '@/components/CommingSoon';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { HowItWorksSection } from '@/components/HowItWorks';
import TransparencySection from '@/components/TransparencySection';
import { Spotlight } from '@/components/ui/spotlight-new';
import WhatYouReceive from '@/components/WhatYouReceive';

export default function Home() {
  return (
    <div className="no-scrollbar">
      <div className=' no-scrollbar w-full rounded-md bg-linear-to-br from-slate-950/50 to-slate-950 antialiased bg-grid-white/[0.02] relative overflow-hidden'>
        <Spotlight />
        <Hero />
        <HowItWorksSection />
        <TransparencySection/>
        <WhatYouReceive/>
        <CommingSoon/>
        <Footer/>
      </div>
    </div>
  );
}
