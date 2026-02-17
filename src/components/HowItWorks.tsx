import { Upload, FileText, BarChart3 } from 'lucide-react';
import {Reveal, StaggerItem} from '@/utils/Reveal';

const steps = [
  {
    icon: Upload,
    title: 'Upload Resume',
    description: 'Upload your resume in PDF or DOCX format',
  },
  {
    icon: FileText,
    title: 'Paste Job Description',
    description: 'Copy and paste the job description you\'re targeting',
  },
  {
    icon: BarChart3,
    title: 'Receive Compatibility Score',
    description: 'Get detailed keyword analysis and compatibility insights',
  },
];

export function HowItWorksSection() {
  return (
    <section className="relative py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <h2 className="text-4xl md:text-5xl font-light text-center mb-20">
            How Aria Evaluates Your Resume
          </h2>
            </Reveal>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12">
          {steps.map((step, index) => (
            <StaggerItem key={index} index={index} className="relative">

              {/* Connection Line */}
              {index < steps.length - 1 && (
                  <div className="hidden md:block absolute top-12 left-[60%] w-[80%] h-px bg-linear-to-r from-neutral-700 to-transparent" />
                )}

              <div className="relative bg-neutral-900/30 border border-neutral-800 rounded-xl p-8 hover:border-neutral-700 transition-colors min-h-25">
                {/* Step Number */}
                <div className="absolute -top-4 -left-4 w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-sm font-medium">
                  {index + 1}
                </div>

                {/* Icon */}
                <div className="w-12 h-12 mb-6 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                  <step.icon className="w-6 h-6 text-blue-400" />
                </div>

                <h3 className="text-xl font-medium mb-3">{step.title}</h3>
                <p className="text-neutral-400 text-lg leading-relaxed">{step.description}</p>
              </div>
          </StaggerItem>
          ))}
        </div>
      </div>
    </section>
  );
}