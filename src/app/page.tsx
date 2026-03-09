
import CommingSoon from '@/components/CommingSoon';
import Header from '@/components/Header';
import Hero from '@/components/Hero';
import { HowItWorksSection } from '@/components/HowItWorks';
import MakeHiringBetter from '@/components/MakeHiringBetter';
import TransparencySection from '@/components/TransparencySection';
import { Spotlight } from '@/components/ui/spotlight-new';
import WhatYouReceive from '@/components/WhatYouReceive';

export default function Home() {
  return (
    <div className="">
      <div className='overflow-hidden'>
        {/* <Spotlight /> */}
        <Header/>
        <Hero />
        <HowItWorksSection />
        <TransparencySection/>
        <WhatYouReceive/>
        <CommingSoon/>
        <MakeHiringBetter/>
        {/* <Footer/> */}
      </div>
    </div>
  );
}
