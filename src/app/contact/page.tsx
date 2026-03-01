import React from 'react'
import Link from 'next/link'
import { Reveal } from '@/utils/Reveal'
import { Mail } from 'lucide-react';
import { SparklesCore } from '@/components/ui/sparkles';
const page = () => {
    return (
        <div className="min-h-[800px] text-neutral-50 relative overflow-hidden">
            {/* Animated Background */}
     <div className="w-full absolute inset-0 h-screen">
        <SparklesCore
          id="tsparticlesfullpage"
          background="transparent"
          minSize={0.6}
          maxSize={1.4}
          particleDensity={10}
          className="w-full h-full"
          particleColor="#FFFFFF"
        />
      </div>
            {/* Header */}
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

            {/* Main Content */}
            <main className="relative z-10">
                <section className="relative px-6 py-24 md:py-32">
                    <div className="max-w-3xl mx-auto">
                        <Reveal
                            className="text-center"
                        >
                            <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-6">
                                Contact
                            </h1>

                            <p className="text-lg text-neutral-400 mb-12">
                                Questions, partnerships, research inquiries, or general feedback.
                            </p>

                            <Reveal
                                className="inline-flex items-center gap-3 px-8 py-4 bg-blue-500 hover:bg-blue-600 text-white rounded-lg text-lg font-medium transition-colors"
                            >
                                <Mail className="w-5 h-5" />
                                support@alchorian.com
                            </Reveal>
                        </Reveal>
                    </div>
                </section>
            </main>
        </div>
    )
}

export default page