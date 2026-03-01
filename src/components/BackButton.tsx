import React from 'react'
import { Button } from './ui/Button'
import { ArrowLeft } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Reveal } from '@/utils/Reveal'
import Link from 'next/link'

type BackButtonProps = {
  className?: string
}

const BackButton: React.FC<BackButtonProps> = ({ className }) => {

  return (
    <div className={cn(className)}>
      <Reveal>
        <Link href="/">
        <Button variant="outline">
          <ArrowLeft /> Back to Home
        </Button>
        </Link>
      </Reveal>
    </div>
  )
}

export default BackButton