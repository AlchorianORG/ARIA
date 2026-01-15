import { Suspense } from 'react'
import VerifyEmailPage from './VerifyEmail'

const page = () => {
  return (
    <div>
          <Suspense fallback={
      <div className="flex h-screen items-center justify-center text-white">
        <p className="text-sm text-neutral-400">Loading…</p>
      </div>
    }>
      <VerifyEmailPage/>
    </Suspense>
    </div>
  )
}

export default page