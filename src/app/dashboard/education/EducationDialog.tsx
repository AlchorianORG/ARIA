'use client';

import { useState, useEffect } from 'react';
import { Education } from './types';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/Button';
import { toast } from 'sonner';

interface Props {
  initialData?: Education;
  onSave: (edu: Education) => void;
  onClose: () => void;
}

export function EducationDialog({ initialData, onSave, onClose }: Props) {
  const [edu, setEdu] = useState<Omit<Education, 'id'>>({
    degree: '',
    institution: '',
    fieldOfStudy: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
  });

  useEffect(() => {
    if (initialData) {
      const { id, ...rest } = initialData;
      setEdu(rest);
    }
  }, [initialData]);

  const handleSubmit = () => {
    if (!edu.degree || !edu.institution || !edu.startDate) {
      toast.error('Fill all required fields');
      return;
    }

    onSave({ ...edu, id: initialData?.id ?? Date.now().toString() });
  };

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="bg-[#141414] border-[#262626] text-white sm:max-w-[500px]">
        <DialogHeader>
          <DialogTitle>{initialData ? 'Edit Education' : 'Add Education'}</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="space-y-2">
            <Label>Degree</Label>
            <Input
              value={edu.degree}
              onChange={(e) => setEdu({ ...edu, degree: e.target.value })}
              placeholder="Bachelor of Science"
              className="bg-[#1f1f1f] border-[#262626] text-white"
            />
          </div>

          <div className="space-y-2">
            <Label>Institution</Label>
            <Input
              value={edu.institution}
              onChange={(e) => setEdu({ ...edu, institution: e.target.value })}
              placeholder="University"
              className="bg-[#1f1f1f] border-[#262626] text-white"
            />
          </div>

          <div className="space-y-2">
            <Label>Field of Study</Label>
            <Input
              value={edu.fieldOfStudy}
              onChange={(e) => setEdu({ ...edu, fieldOfStudy: e.target.value })}
              placeholder="Computer Science"
              className="bg-[#1f1f1f] border-[#262626] text-white"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label>Start Date</Label>
              <Input
                type="month"
                value={edu.startDate}
                onChange={(e) => setEdu({ ...edu, startDate: e.target.value })}
                className="bg-[#1f1f1f] border-[#262626] text-white"
              />
            </div>

            <div>
              <Label>End Date</Label>
              <Input
                type="month"
                value={edu.endDate}
                disabled={edu.current}
                onChange={(e) => setEdu({ ...edu, endDate: e.target.value })}
                className="bg-[#1f1f1f] border-[#262626] text-white disabled:opacity-50"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={edu.current}
              onChange={(e) => setEdu({ ...edu, current: e.target.checked, endDate: '' })}
              className="w-4 h-4 rounded border-[#262626] bg-[#1f1f1f]"
            />
            <Label className="cursor-pointer">I currently study here</Label>
          </div>

          <div className="space-y-2">
            <Label>Description</Label>
            <Textarea
              value={edu.description}
              onChange={(e) => setEdu({ ...edu, description: e.target.value })}
              placeholder="Additional details"
              rows={3}
              className="bg-[#1f1f1f] border-[#262626] text-white"
            />
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button variant="outline" onClick={onClose} className="bg-transparent border-[#262626] text-white">
              Cancel
            </Button>
            <Button onClick={handleSubmit} className="bg-[#a855f7] hover:bg-[#9333ea] text-white">
              {initialData ? 'Save' : 'Add'}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
