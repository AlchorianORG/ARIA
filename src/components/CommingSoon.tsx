import { Sparkles, ArrowRight } from 'lucide-react';
import { Button } from './ui/Button';
import { Reveal } from '@/utils/Reveal';
import WaitListSection from './WaitListSection';

const CommingSoon = () => {
  return (
        <section className="relative py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <Reveal className="relative bg-linear-to-br from-blue-950/30 to-violet-950/30 border border-blue-500/20 rounded-2xl p-10 md:p-12 overflow-hidden" >

          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-blue-400" />
              <span className="text-sm font-medium text-blue-400 uppercase tracking-wider">
                Coming Soon
              </span>
            </div>

            <h2 className="text-3xl md:text-4xl font-light mb-4">
              Resume Optimization Engine
            </h2>

            <p className="text-lg text-neutral-300 leading-relaxed mb-8">
              Aria will soon automatically restructure and rewrite your resume to maximize compatibility for specific job descriptions — <strong className="text-white">without fabricating experience</strong>.
            </p>

            <WaitListSection/>
            {/* <Button className="bg-blue-500 hover:bg-blue-600 text-white group">
              Join Early Access
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button> */}
          </div>
          </Reveal>
      </div>
    </section>
  )
}

export default CommingSoon