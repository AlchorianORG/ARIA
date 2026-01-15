'use client'

import { Spotlight } from './ui/spotlight-new'
import React from 'react'

const Hero = () => {
    return (
        <div className='h-screen w-full rounded-md flex flex-col items-center justify-center bg-linear-to-br from-purple-800/50 via-slate-950 to-slate-950 antialiased bg-grid-white/[0.02] relative overflow-hidden'>
            <Spotlight />
            <div className=" p-4 max-w-7xl mx-auto relative z-10 w-full ">
                <h1 className="text-4xl md:text-5xl font-bold text-center bg-clip-text text-transparent bg-linear-to-b from-neutral-50 to-neutral-400 bg-opacity-50">
                    Welcome to ARIA
                </h1>
                <p className="mt-10 font-normal text-lg text-neutral-300 max-w-lg text-center mx-auto">
                    An AI layer that understands candidates beyond CVs — intent, readiness, and real signals.
                </p>
            </div>
            <a href="https://alchorian.netlify.app/aria" target='blank'>
            <button className="px-2 h-10 w-50 rounded-md font-bold hover:-translate-y-1 transform transition duration-200 hover:shadow-md bg-linear-to-r from-purple-600 to-blue-600 text-white text-sm md:text-[15px] border-0 shadow-lg shadow-purple-500/50 hover:from-blue-500 hover:to-purple-500 cursor-pointer">
                About Aria
            </button>
            </a>
            <div className='mt-8 max-w-sm w-full'>
                <h2 className='text-center text-lg text-gray-400 '>Already a user?</h2>
                <div className='flex items-center justify-center gap-20 mt-2'>
                    <a href="/login">Login</a>
                    <a href="/signup">Signup</a>
                </div>
            </div>

        </div>
    )
}

export default Hero