import AnimatedScoreMockup from './AnimatedScoreMockup'
import { Reveal } from '@/utils/Reveal'
import { Spotlight } from './ui/spotlight-new'
import TryATSCTA from './ui/TryATSCTA'
const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
            <Spotlight />
            <div className="max-w-7xl mx-auto w-full">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <Reveal>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-light tracking-tight mb-6 leading-tight">
                            Check Resume vs Job Description{' '}
                            <span className="text-blue-400">Compatibility</span>
                        </h1>
                        <p className="text-lg md:text-xl text-neutral-400 mb-8 leading-relaxed max-w-2xl">
                            Aria analyzes your resume against a specific job description using logic inspired by Boolean-based Applicant Tracking Systems.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
                            <TryATSCTA/>
                        </div>

                        <p className="text-sm text-neutral-500 mt-4">
                            No login required. Free during beta.
                        </p>
                    </Reveal>
                    <Reveal>

                        <AnimatedScoreMockup />
                    </Reveal>
                </div>
            </div>
        </section>
    )
}

export default Hero