
import { Reveal } from '@/utils/Reveal'
import Link from 'next/link'
import { SparklesCore } from '@/components/ui/sparkles'
const page = () => {
    return (
        <div className='min-h-200 text-neutral-50 relative overflow-hidden'>
                 <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={2}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
            <Reveal>

                <header className="relative z-20 py-6 px-6">
                    <div className="max-w-7xl mx-auto">
                        <Link
                            href={'/'}
                            className="inline-block text-neutral-200 hover:text-white transition-colors"
                        >
                            <div className="text-lg font-medium">
                                <span className="text-blue-400">Aria</span> by Alchorian
                            </div>
                        </Link>
                    </div>
                </header>
            </Reveal>
            <Reveal>

                <main className="relative z-10">
                    <section className="relative px-6 py-24 md:py-32">
                        <div className="max-w-3xl mx-auto">
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-8">
                                About Alchorian
                            </h1>

                            <p className="text-lg md:text-xl text-neutral-400 leading-relaxed">
                                Alchorian is building infrastructure for more intelligent hiring. While modern recruitment relies on structured systems, the logic behind those systems is often opaque and narrowly defined. We believe hiring should be transparent, structured, and aligned with real capability — not reduced to surface-level keyword matching. Aria is our first step in that direction: a tool designed to reveal alignment, expose gaps, and bring clarity to how resumes are evaluated. Our broader mission is to develop systems that make hiring more accurate, fair, and grounded in measurable insight.
                            </p>
                        </div>
                    </section>
                </main>
            </Reveal>
        </div>
    )
}

export default page