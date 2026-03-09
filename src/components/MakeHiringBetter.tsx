import { Reveal } from '@/utils/Reveal';
import { Button } from './ui/button';
import { ArrowRight } from 'lucide-react';

const MakeHiringBetter = () => {
    const TYPEFORM = process.env.NEXT_PUBLIC_TYPEFORM_API;
    return (
        <section className="relative py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <Reveal className="relative bg-neutral-900/40 backdrop-blur-sm border border-blue-500/20 rounded-2xl p-8 md:p-12 overflow-hidden"
                >
                    {/* Gradient glow blobs */}
                    <div className="absolute top-0 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl" />
                    <div className="absolute bottom-0 right-1/4 w-64 h-64 bg-violet-500/10 rounded-full blur-3xl" />

                    {/* Content */}
                    <div className="relative z-10 text-center space-y-6">
                        {/* Badge */}
                        <Reveal>
                            <span className="text-xs uppercase tracking-widest text-blue-400 font-medium">
                                Research Initiative
                            </span>
                        </Reveal>

                        {/* Heading */}
                        <Reveal className="text-3xl md:text-4xl lg:text-5xl font-light">
                            Help Us Redesign Hiring

                        </Reveal>

                        {/* Subtext */}
                        <Reveal
                            className="text-neutral-400 max-w-2xl mx-auto leading-relaxed"
                        >
                            We&apos;re building a better hiring ecosystem and want your insights.
                            Share your experience and help shape the future of recruitment technology.
                        </Reveal>

                        {/* CTA Button */}
                        <Reveal
                            className="pt-4"
                        >
                            <a href={TYPEFORM} target='_blank'>

                            <Button
                                size="lg"
                                className="w-full md:w-auto bg-blue-500 hover:bg-blue-600 text-white group"
                                >
                                Take 3-Minute Survey
                                <Reveal
                                >
                                    <ArrowRight className="ml-2 h-4 w-4" />
                                </Reveal>
                            </Button>
                                    </a>
                        </Reveal>
                    </div>
                </Reveal>
            </div>
        </section>
    )
}

export default MakeHiringBetter