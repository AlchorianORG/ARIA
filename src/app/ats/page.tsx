import React from 'react'
import JobDescription from './JobDescription'
import BackButton from '@/components/BackButton'
import ResumeUpload from './ResumeUpload'

const page = () => {
  return (
    <div className='max-w-5xl mx-auto flex flex-col justify-center py-10  gap-5 '>
        <BackButton className='px-5 md:px-20'/>
        <JobDescription/>
        {/* <ResumeUpload/> */}
    </div>
  )
}

export default page