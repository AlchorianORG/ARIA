import React from 'react'
import { Field,FieldLabel,FieldDescription } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
const ResumeUpload = () => {
  return (
    <div>
        <Field>
            <FieldLabel htmlFor=''>Resume</FieldLabel>
            <Input id='resume' type='file' />
            <FieldDescription>Select a Resume to upload pdf and dox</FieldDescription>
        </Field>
    </div>
  )
}

export default ResumeUpload