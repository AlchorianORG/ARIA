'use client';

import { useEffect, useState } from 'react';
import { EducationCard } from './EducationCard';
import { EducationDialog } from './EducationDialog';
import { Education } from './types';
import { Button } from '@/components/ui/Button';
import { Plus } from 'lucide-react';
import { getCurrentUser, updateEducation } from '@/lib/api/Users';
import { toast } from 'sonner';

export function EducationSection() {
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [userId, setUserId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const [editingEdu, setEditingEdu] = useState<Education | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  // Fetch education on load
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const user = await getCurrentUser();
        setUserId(user.id);
        setEducationList(Array.isArray(user.education) ? user.education : []);
      } catch (err) {
        console.error(err);
        toast.error('Failed to fetch education');
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSave = async (edu: Education) => {
    if (!userId) return;

    let updatedList: Education[];
    if (editingEdu) {
      // Update existing
      updatedList = educationList.map((e) => (e.id === edu.id ? edu : e));
    } else {
      // Add new
      updatedList = [edu, ...educationList];
    }

    setEducationList(updatedList);
    setEditingEdu(null);
    setDialogOpen(false);

    try {
      await updateEducation(userId, updatedList);
      toast.success(editingEdu ? 'Education updated' : 'Education added');
    } catch (err) {
      console.error(err);
      toast.error('Failed to save education');
      setEducationList(educationList); // rollback
    }
  };

  const handleDelete = async (id: string) => {
    if (!userId) return;

    const updatedList = educationList.filter((e) => e.id !== id);
    setEducationList(updatedList);

    try {
      await updateEducation(userId, updatedList);
      toast.success('Education deleted');
    } catch (err) {
      console.error(err);
      toast.error('Failed to delete education');
      setEducationList(educationList); // rollback
    }
  };

  const handleEdit = (edu: Education) => {
    setEditingEdu(edu);
    setDialogOpen(true);
  };

  const handleAdd = () => {
    setEditingEdu(null);
    setDialogOpen(true);
  };

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl text-white">Education</h1>

        <Button
          className="bg-[#a855f7] hover:bg-[#9333ea] text-white gap-2"
          onClick={handleAdd}
        >
          <Plus className="w-4 h-4" strokeWidth={2} /> Add education
        </Button>
      </div>

      {loading ? (
        <div className="text-white">Loading...</div>
      ) : educationList.length === 0 ? (
        <div className="text-neutral-400">No education added yet.</div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu) => (
            <EducationCard
              key={edu.id}
              edu={edu}
              onDelete={handleDelete}
              onEdit={() => handleEdit(edu)}
            />
          ))}
        </div>
      )}

      {/* Single Dialog for Add/Edit */}
      {dialogOpen && (
        <EducationDialog
          initialData={editingEdu ?? undefined}
          onSave={handleSave}
          onClose={() => setDialogOpen(false)}
        />
      )}
    </div>
  );
}
