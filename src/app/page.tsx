
import CommingSoon from '@/components/CommingSoon';
import Footer from '@/components/Footer';
import Hero from '@/components/Hero';
import { HowItWorksSection } from '@/components/HowItWorks';
import TransparencySection from '@/components/TransparencySection';
import { Spotlight } from '@/components/ui/spotlight-new';
import WaitListSection from '@/components/WaitListSection';
import WhatYouReceive from '@/components/WhatYouReceive';

export default function Home() {
  return (
    <div className="">
      <div className=''>
        <Spotlight />
        <Hero />
        <HowItWorksSection />
        <TransparencySection/>
        <WhatYouReceive/>
        <CommingSoon/>
        <WaitListSection/>
        {/* <Footer/> */}
      </div>
    </div>
  );
}
