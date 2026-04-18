import React from 'react'
import { Reveal } from '@/utils/Reveal'
import { Button } from './ui/button'
import Link from 'next/link'
const Header = () => {
  return (
    <div>
        
        <Reveal>
            <header className='relative z-20 py-6 px-6'>

            
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link 
          href="/" 
          className="inline-block text-neutral-200 hover:text-white transition-colors"
        >
          <div className="text-lg font-medium">
            <span className="text-blue-400">Aria</span> by Alchorian
          </div>
        </Link>
        
        <div className="flex items-center gap-3">
          <Button 
            variant="ghost" 
            className="text-neutral-300 hover:text-white hover:bg-neutral-800"
            asChild
          >
            <Link href="/login">Login</Link>
          </Button>
          <Button 
            className="bg-blue-500 hover:bg-blue-600 text-white"
            asChild
          >
            <Link href="/signup">Sign Up</Link>
          </Button>
        </div>
      </div>
      </header>
            </Reveal>
    </div>
  )
}

export default Header