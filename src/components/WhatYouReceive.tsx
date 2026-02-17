import { Target, List, AlertCircle, Sparkles } from 'lucide-react';
import { Reveal, StaggerItem } from '@/utils/Reveal';

const features = [
    {
        icon: Target,
        title: 'Boolean-Based Compatibility Score',
        description: 'Precise scoring based on keyword presence and frequency matching',
    },
    {
        icon: List,
        title: 'Exact Transparency of Missing Keywords',
        description: 'See exactly which critical keywords are absent from your resume',
    },
    {
        icon: AlertCircle,
        title: 'Synonym & Term Variation Detection',
        description: 'Identifies mismatches like React vs React.js, HTML vs HTML5',
    },
    {
        icon: Sparkles,
        title: 'AI-Generated Alignment Summary',
        description: 'Clear recommendations on how to improve your compatibility',
    },
];

const WhatYouReceive = () => {
    return (
        <div>
            <section className="relative py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <Reveal>
                        <div className="text-center mb-16">
                            <h2 className="text-4xl md:text-5xl font-light mb-4">
                                What You&apos;ll Receive
                            </h2>
                        </div>
                    </Reveal>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {features.map((feature, index) => (
                            <StaggerItem key={index} index={index}
                                className="group relative bg-neutral-900/30 border border-neutral-800 rounded-xl p-6 hover:border-blue-500/30 transition-all duration-300"
                            >
                                {/* Icon */}
                                <div className="w-12 h-12 mb-4 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
                                    <feature.icon className="w-6 h-6 text-blue-400" />
                                </div>

                                <h3 className="text-lg font-medium mb-2">{feature.title}</h3>
                                <p className="text-neutral-400 text-sm leading-relaxed">
                                    {feature.description}
                                </p>

                                {/* Hover glow */}
                                <div className="absolute inset-0 rounded-xl bg-linear-to-br from-blue-500/0 to-violet-500/0 group-hover:from-blue-500/5 group-hover:to-violet-500/5 transition-all duration-300 -z-10" />
                            </StaggerItem>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    )
}

export default WhatYouReceive