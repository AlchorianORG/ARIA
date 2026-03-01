import React from 'react'
import { Reveal } from '@/utils/Reveal'
import Link from 'next/link'
const Header = () => {
  return (
    <div>
        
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
    </div>
  )
}

export default Header