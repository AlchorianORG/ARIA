/* eslint-disable @typescript-eslint/no-explicit-any */
'use client'
import { useEffect, useState } from 'react';
import React from 'react'
import { motion } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, AlertTriangle, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import BackButton from '@/components/BackButton';
const Results = () => {
    const [result, setResult] = useState<any>(null)

    useEffect(() => {
        const stored = sessionStorage.getItem("atsResult")
        if (stored) {
            setResult(JSON.parse(stored))
        }
    }, [])

    if (!result) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-neutral-950 text-neutral-400">
                Loading result...
            </div>
        );
    }

    console.log("Result", result.data);

    // Mock evaluation data - in a real app, this would come from the analysis
    const score = 68;
    const matchedKeywords = [
        'React',
        'JavaScript',
        'Node.js',
        'TypeScript',
        'AWS',
        'MongoDB',
        'REST API',
        'Git',
    ];
    const missingKeywords = [
        'Docker',
        'Kubernetes',
        'CI/CD',
        'Microservices',
        'GraphQL',
        'Redis',
    ];
    const synonymMismatches = [
        { resume: 'React', jd: 'React.js', status: 'warning' },
        { resume: 'JavaScript', jd: 'JS', status: 'warning' },
        { resume: 'Node.js', jd: 'NodeJS', status: 'warning' },
    ];

    const aiSummary = `Your resume shows strong fundamentals in full-stack development, but there are critical gaps in DevOps and modern architecture patterns that could significantly impact ATS scoring.

Key Issues:
• Missing container technologies (Docker, Kubernetes) which appear 12 times in the JD
• No mention of CI/CD pipeline experience - a required skill
• Microservices architecture not referenced despite being central to the role
• GraphQL missing while REST API is present

The Boolean logic used by many ATS systems will flag these exact keyword absences, potentially filtering your application before human review.

Recommendations:
• Add Docker/Kubernetes experience if you have it, even from personal projects
• Explicitly mention any CI/CD tools used (Jenkins, GitHub Actions, etc.)
• Restructure experience descriptions to include "microservices" terminology
• Consider adding a Technical Skills section for exact keyword matching`;
    return (
        <div>

            <div className="min-h-screen bg-neutral-950 text-neutral-50 relative overflow-hidden">
                {/* Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
                        <defs>
                            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="currentColor" strokeWidth="0.5" />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid)" />
                    </svg>
                    <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl" />
                    <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl" />
                </div>

                {/* Content */}
                <div className="relative z-10 px-6 py-12">
                    <div className="max-w-5xl mx-auto">
                        {/* Header */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8"
                        >
                            <BackButton className="mb-6" />
                            {/* <Button
                                variant="ghost"
                                // onClick={onBack}
                                className="mb-6 text-neutral-400 hover:text-neutral-200"
                            >
                                <ArrowLeft className="mr-2 w-4 h-4" />
                                Back to Home
                            </Button> */}

                            <h1 className="text-4xl md:text-5xl font-light mb-4">
                                ATS Compatibility Analysis
                            </h1>
                        </motion.div>

                        <div className="space-y-6">
                            {/* Compatibility Score */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 }}
                                className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8"
                            >
                                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
                                    <div>
                                        <h2 className="text-2xl font-light mb-2">Compatibility Score</h2>
                                        <p className="text-neutral-400 text-sm">
                                            Boolean-based keyword matching analysis
                                        </p>
                                    </div>
                                    <div className="flex items-baseline gap-3">
                                        <motion.span
                                            className={`text-6xl font-light ${result.data.totalScore >= 80 ? 'text-green-400' : score >= 60 ? 'text-amber-400' : 'text-red-400'
                                                }`}
                                            initial={{ opacity: 0, scale: 0.5 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3, type: 'spring' }}
                                        >
                                            {result.data.totalScore}
                                        </motion.span>
                                        <span className="text-2xl text-neutral-500">%</span>
                                    </div>
                                </div>

                                {/* Warning Message */}
                                {result.data.totalScore < 50 ? (

                                    <div className="mt-6 bg-amber-500/10 border border-amber-500/20 rounded-lg p-4">
                                        <div className="flex gap-3">
                                            <AlertTriangle className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                                            <div className="text-sm text-amber-200/90">
                                                <strong className="text-amber-300">This score may feel harsh.</strong> ATS systems use Boolean logic,
                                                meaning missing keywords significantly impact compatibility. This is intentional — the goal is accuracy, not flattery.
                                            </div>
                                        </div>
                                    </div>
                                ) : (<></>)
                                }
                            </motion.div>

                            {/* Matched Keywords */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 }}
                                className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <CheckCircle2 className="w-6 h-6 text-green-400" />
                                    <h2 className="text-2xl font-light">Matched Keywords</h2>
                                    <span className="text-neutral-500">({result.data.matchedSkills.length})</span>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {result.data.matchedSkills.map((keyword, i) => (
                                        <motion.div
                                            key={keyword}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.3 + i * 0.05 }}
                                            className="px-4 py-2 bg-green-500/10 border border-green-500/30 rounded-lg text-green-300"
                                        >
                                            {keyword}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Missing Keywords */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-neutral-900/50 border border-red-500/20 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <XCircle className="w-6 h-6 text-red-400" />
                                    <h2 className="text-2xl font-light">Missing Keywords</h2>
                                    <span className="text-neutral-500">({result.data.missingRequiredSkills.length})</span>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {result.data.missingRequiredSkills.map((keyword, i) => (
                                        <motion.div
                                            key={keyword}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.4 + i * 0.05 }}
                                            className="px-4 py-2 bg-red-500/10 border border-red-500/30 rounded-lg text-red-300"
                                        >
                                            {keyword}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>



                            {/* Missing Prefered Skills */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 }}
                                className="bg-neutral-900/50 border border-yellow-500/20 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <XCircle className="w-6 h-6 text-yellow-400" />
                                    <h2 className="text-2xl font-light">Missing Preferred Skills</h2>
                                    <span className="text-neutral-500">({result.data.missingPreferredSkills.length})</span>
                                </div>

                                <div className="flex flex-wrap gap-3">
                                    {result.data.missingPreferredSkills.map((keyword, i) => (
                                        <motion.div
                                            key={keyword}
                                            initial={{ opacity: 0, scale: 0.8 }}
                                            animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.4 + i * 0.05 }}
                                            className="px-4 py-2 bg-red-500/10 border border-yellow-500/30 rounded-lg text-yellow-300"
                                        >
                                            {keyword}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Synonym Mismatches */}
                            {/* <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 }}
                                className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <AlertTriangle className="w-6 h-6 text-amber-400" />
                                    <h2 className="text-2xl font-light">Synonym & Term Variations</h2>
                                </div>

                                <p className="text-neutral-400 text-sm mb-6">
                                    These variations may cause issues in strict Boolean-based ATS systems
                                </p>

                                <div className="space-y-3">
                                    {synonymMismatches.map((mismatch, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, x: -20 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.5 + i * 0.1 }}
                                            className="flex items-center justify-between bg-neutral-950/50 border border-amber-500/20 rounded-lg p-4"
                                        >
                                            <div className="flex items-center gap-4">
                                                <span className="text-neutral-300">Your resume:</span>
                                                <code className="px-3 py-1 bg-blue-500/10 border border-blue-500/30 rounded text-blue-300 text-sm">
                                                    {mismatch.resume}
                                                </code>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <span className="text-neutral-300">Job description:</span>
                                                <code className="px-3 py-1 bg-amber-500/10 border border-amber-500/30 rounded text-amber-300 text-sm">
                                                    {mismatch.jd}
                                                </code>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div> */}

                            {/* AI Summary */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 }}
                                className="bg-gradient-to-br from-violet-950/30 to-blue-950/30 border border-violet-500/20 rounded-2xl p-8"
                            >
                                <div className="flex items-center gap-3 mb-6">
                                    <Sparkles className="w-6 h-6 text-violet-400" />
                                    <h2 className="text-2xl font-light">AI-Generated Alignment Summary</h2>
                                </div>

                                <div className="prose prose-invert max-w-none">
                                    <div className="text-neutral-300 leading-relaxed whitespace-pre-line">
                                        {result.data.aiSummary}
                                    </div>
                                </div>
                            </motion.div>

                            {/* CTA for Waitlist */}
                            <motion.div
                                initial={{ opacity: 0, y: 30 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.6 }}
                                className="bg-neutral-900/50 border border-blue-500/20 rounded-2xl p-8 text-center"
                            >
                                <h2 className="text-2xl font-light mb-3">Want Automatic Optimization?</h2>
                                <p className="text-neutral-400 mb-6">
                                    Our Resume Optimization Engine will soon automatically restructure your resume
                                    to maximize compatibility — without fabricating experience.
                                </p>
                                <Button
                                    // onClick={onJoinWaitlist}
                                    size="lg"
                                    className="bg-blue-500 hover:bg-blue-600 text-white"
                                >
                                    Join Early Access Waitlist
                                </Button>
                            </motion.div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Results