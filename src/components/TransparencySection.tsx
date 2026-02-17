import React from 'react'
import BooleanLogicViz from './BooleanLogicVisualization';
import { Reveal, SideReveal } from '@/utils/Reveal';

const TransparencySection = () => {
    return (
        <div>
            <section className="relative py-24 px-6">
                <div className="max-w-5xl mx-auto">
                    <Reveal>
                        <div className="bg-neutral-900/50 border border-amber-500/20 rounded-2xl p-10 md:p-12">
                            <h2 className="text-3xl md:text-4xl font-light mb-6 text-amber-400">
                                Why Your Score May Feel Harsh
                            </h2>

                            <div className="space-y-4 text-neutral-300 leading-relaxed mb-8">
                                <p>
                                    Traditional Applicant Tracking Systems often rely on <strong className="text-white">Boolean matching logic</strong> — meaning they scan for exact keyword presence, frequency, and structured alignment.
                                </p>
                                <p>
                                    Arias compatibility engine is designed with similar logic in mind.
                                </p>
                            </div>

                            <div className="bg-neutral-950/50 border border-neutral-800 rounded-xl p-6 mb-8">
                                <h3 className="text-lg font-medium mb-4">This means:</h3>
                                <ul className="space-y-3">
                                    {[
                                        'Missing keywords significantly impact score',
                                        'Poor keyword placement reduces alignment',
                                        'Generalized experience may not match specific JD requirements',
                                    ].map((item, i) => (
                                        <SideReveal key={i} index={i} className='flex items-start gap-3'>
                                            <div className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                                            <span className="text-neutral-400">{item}</span>
                                        </SideReveal>
                                    ))}
                                </ul>
                            </div>

                            {/* Boolean Logic Visualization */}
                            <BooleanLogicViz />

                            <p className="text-sm text-neutral-500 italic mt-8 border-l-2 border-neutral-700 pl-4">
                                This is intentional. The goal is accuracy, not flattery.
                            </p>
                        </div>
                    </Reveal>
                </div>
            </section>
        </div>
    )
}

export default TransparencySection


