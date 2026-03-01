import React from 'react'
import { Reveal } from '@/utils/Reveal'
import Link from 'next/link'
import { SparklesCore } from '@/components/ui/sparkles'
const page = () => {
  return (
    <div className="min-h-screen text-neutral-50 relative overflow-hidden">
      {/* Animated Background */}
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
            <Reveal>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-light mb-4">
                Privacy Policy
              </h1>
              
              <p className="text-sm text-neutral-500 mb-12">
                Last updated: March 2026
              </p>

              {/* Introduction */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Introduction</h2>
                <p className="text-neutral-400 leading-relaxed">
                  Alchorian is committed to protecting your privacy. This Privacy Policy explains how we collect, use, and safeguard your information when you use Aria and our related services. By using our services, you agree to the practices described in this policy.
                </p>
              </div>

              {/* Information We Collect */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Information We Collect</h2>
                <p className="text-neutral-400 leading-relaxed mb-4">
                  We collect information that you provide directly to us, including:
                </p>
                <ul className="list-disc list-inside text-neutral-400 leading-relaxed space-y-2">
                  <li>Contact information such as name and email address</li>
                  <li>Resume content and job descriptions you upload for analysis</li>
                  <li>Feedback and survey responses</li>
                  <li>Technical data such as IP address, browser type, and device information</li>
                </ul>
              </div>

              {/* How We Use Information */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">How We Use Information</h2>
                <p className="text-neutral-400 leading-relaxed mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside text-neutral-400 leading-relaxed space-y-2">
                  <li>Provide and improve our ATS compatibility analysis services</li>
                  <li>Communicate with you about updates, features, and research initiatives</li>
                  <li>Analyze usage patterns to enhance our platform</li>
                  <li>Conduct research to improve hiring technologies</li>
                  <li>Comply with legal obligations and enforce our terms</li>
                </ul>
              </div>

              {/* Data Storage and Retention */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Data Storage and Retention</h2>
                <p className="text-neutral-400 leading-relaxed">
                  Your data is stored securely using industry-standard encryption. Resume and job description content submitted during beta testing is retained only for the duration necessary to provide analysis results and improve our algorithms. We do not sell or share your personal information with third parties for marketing purposes.
                </p>
              </div>

              {/* Third-Party Services */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Third-Party Services</h2>
                <p className="text-neutral-400 leading-relaxed">
                  We may use third-party service providers to help operate our platform, including hosting, analytics, and communication tools. These providers are contractually obligated to protect your data and use it only for the purposes we specify.
                </p>
              </div>

              {/* Your Rights (UK GDPR) */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Your Rights (UK GDPR)</h2>
                <p className="text-neutral-400 leading-relaxed mb-4">
                  Under UK GDPR, you have the right to:
                </p>
                <ul className="list-disc list-inside text-neutral-400 leading-relaxed space-y-2">
                  <li>Access your personal data</li>
                  <li>Correct inaccurate or incomplete data</li>
                  <li>Request deletion of your data</li>
                  <li>Object to or restrict certain processing activities</li>
                  <li>Request data portability</li>
                  <li>Withdraw consent at any time</li>
                </ul>
                <p className="text-neutral-400 leading-relaxed mt-4">
                  To exercise these rights, please contact us at support@alchorian.com.
                </p>
              </div>

              {/* Changes to This Policy */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Changes to This Policy</h2>
                <p className="text-neutral-400 leading-relaxed">
                  We may update this Privacy Policy from time to time. We will notify you of any significant changes by posting the updated policy on our website and updating the &quot;Last updated&quot; date. Your continued use of our services after changes are posted constitutes acceptance of the revised policy.
                </p>
              </div>

              {/* Contact */}
              <div className="mb-12">
                <h2 className="text-2xl font-light mb-4">Contact</h2>
                <p className="text-neutral-400 leading-relaxed">
                  If you have questions or concerns about this Privacy Policy or our data practices, please contact us at{' '}
                  <a href="mailto:support@alchorian.com" className="text-blue-400 hover:text-blue-300 transition-colors">
                    support@alchorian.com
                  </a>
                  .
                </p>
              </div>
            </Reveal>
          </div>
        </section>
      </main>
      </div>
  )
}

export default page