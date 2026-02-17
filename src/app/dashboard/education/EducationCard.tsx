'use client';

import { Education } from './types';
import { Pencil, Trash2 } from 'lucide-react';

interface Props {
  edu: Education;
  onDelete: (id: string) => void;
  onEdit: () => void; // callback to open dialog
}

export function EducationCard({ edu, onDelete, onEdit }: Props) {
  return (
    <div className="bg-[#141414] border border-[#262626] rounded-lg p-6 hover:border-[#363636] transition-colors">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg text-white mb-1">{edu.degree}</h3>
          <p className="text-[#a1a1a1] mb-1">{edu.institution}</p>
          {edu.fieldOfStudy && <p className="text-sm text-[#737373] mb-3">{edu.fieldOfStudy}</p>}
          <p className="text-sm text-[#737373] mb-4">
            {edu.startDate} - {edu.current ? 'Present' : edu.endDate}
          </p>
          {edu.description && <p className="text-[#a1a1a1]">{edu.description}</p>}
        </div>

        <div className="flex gap-2">
          <button onClick={onEdit} className="text-[#a1a1a1] hover:text-white p-2">
            <Pencil className="w-4 h-4" strokeWidth={1.5} />
          </button>
          <button onClick={() => onDelete(edu.id)} className="text-[#a1a1a1] hover:text-[#dc2626] p-2">
            <Trash2 className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
