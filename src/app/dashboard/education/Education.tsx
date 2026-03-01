'use client'

import { useState } from "react";
import { Plus, Pencil, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

interface Education {
  id: string;
  degree: string;
  institution: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export function Education() {
  const [educationList, setEducationList] = useState<Education[]>([]);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newEducation, setNewEducation] = useState({
    degree: "",
    institution: "",
    fieldOfStudy: "",
    startDate: "",
    endDate: "",
    current: false,
    description: "",
  });

  const handleAddEducation = () => {
    if (!newEducation.degree || !newEducation.institution || !newEducation.startDate) {
      toast.error("Please fill in all required fields");
      return;
    }

    const education: Education = {
      id: Date.now().toString(),
      ...newEducation,
    };

    setEducationList([education, ...educationList]);
    setNewEducation({
      degree: "",
      institution: "",
      fieldOfStudy: "",
      startDate: "",
      endDate: "",
      current: false,
      description: "",
    });
    setIsAddDialogOpen(false);
    toast.success("Education added successfully");
  };

  const handleDelete = (id: string) => {
    setEducationList(educationList.filter(edu => edu.id !== id));
    toast.success("Education deleted");
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return "Present";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", year: "numeric" });
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl text-white mb-2">Education</h1>
          <p className="text-[#a1a1a1]">Add your educational background</p>
        </div>
        
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="bg-[#a855f7] hover:bg-[#9333ea] text-white gap-2">
              <Plus className="w-4 h-4" strokeWidth={2} />
              Add education
            </Button>
          </DialogTrigger>
          <DialogContent className="bg-[#141414] border-[#262626] text-white sm:max-w-[500px]">
            <DialogHeader>
              <DialogTitle className="text-white">Add education</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 mt-4">
              <div className="space-y-2">
                <Label htmlFor="degree" className="text-[#e5e5e5]">Degree</Label>
                <Input
                  id="degree"
                  value={newEducation.degree}
                  onChange={(e) => setNewEducation({ ...newEducation, degree: e.target.value })}
                  className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7]"
                  placeholder="e.g. Bachelor of Science"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="institution" className="text-[#e5e5e5]">Institution</Label>
                <Input
                  id="institution"
                  value={newEducation.institution}
                  onChange={(e) => setNewEducation({ ...newEducation, institution: e.target.value })}
                  className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7]"
                  placeholder="University name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="fieldOfStudy" className="text-[#e5e5e5]">Field of study</Label>
                <Input
                  id="fieldOfStudy"
                  value={newEducation.fieldOfStudy}
                  onChange={(e) => setNewEducation({ ...newEducation, fieldOfStudy: e.target.value })}
                  className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7]"
                  placeholder="e.g. Computer Science"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate" className="text-[#e5e5e5]">Start date</Label>
                  <Input
                    id="startDate"
                    type="month"
                    value={newEducation.startDate}
                    onChange={(e) => setNewEducation({ ...newEducation, startDate: e.target.value })}
                    className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7]"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate" className="text-[#e5e5e5]">End date</Label>
                  <Input
                    id="endDate"
                    type="month"
                    value={newEducation.endDate}
                    onChange={(e) => setNewEducation({ ...newEducation, endDate: e.target.value })}
                    disabled={newEducation.current}
                    className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7] disabled:opacity-50"
                  />
                </div>
              </div>

              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  id="currentEducation"
                  checked={newEducation.current}
                  onChange={(e) => setNewEducation({ ...newEducation, current: e.target.checked, endDate: "" })}
                  className="w-4 h-4 rounded border-[#262626] bg-[#1f1f1f] text-[#a855f7] focus:ring-[#a855f7]"
                />
                <Label htmlFor="currentEducation" className="text-[#e5e5e5] font-normal cursor-pointer">
                  I currently study here
                </Label>
              </div>

              <div className="space-y-2">
                <Label htmlFor="eduDescription" className="text-[#e5e5e5]">Description (optional)</Label>
                <Textarea
                  id="eduDescription"
                  value={newEducation.description}
                  onChange={(e) => setNewEducation({ ...newEducation, description: e.target.value })}
                  rows={3}
                  className="bg-[#1f1f1f] border-[#262626] text-white focus:border-[#a855f7] focus:ring-[#a855f7] resize-none"
                  placeholder="Additional details about your education"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <Button 
                  variant="outline" 
                  onClick={() => setIsAddDialogOpen(false)}
                  className="bg-transparent border-[#262626] text-white hover:bg-[#1f1f1f] hover:text-white"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleAddEducation}
                  className="bg-[#a855f7] hover:bg-[#9333ea] text-white"
                >
                  Add education
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {educationList.length === 0 ? (
        <div className="bg-[#141414] border border-[#262626] border-dashed rounded-lg p-12 text-center">
          <p className="text-[#a1a1a1] mb-4">No education added yet</p>
          <Button 
            onClick={() => setIsAddDialogOpen(true)}
            variant="outline"
            className="gap-2 bg-transparent border-[#262626] text-white hover:bg-[#1f1f1f] hover:text-white"
          >
            <Plus className="w-4 h-4" strokeWidth={2} />
            Add your first education
          </Button>
        </div>
      ) : (
        <div className="space-y-4">
          {educationList.map((edu) => (
            <div key={edu.id} className="bg-[#141414] border border-[#262626] rounded-lg p-6 hover:border-[#363636] transition-colors">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg text-white mb-1">{edu.degree}</h3>
                  <p className="text-[#a1a1a1] mb-1">{edu.institution}</p>
                  {edu.fieldOfStudy && (
                    <p className="text-sm text-[#737373] mb-3">{edu.fieldOfStudy}</p>
                  )}
                  <p className="text-sm text-[#737373] mb-4">
                    {formatDate(edu.startDate)} - {edu.current ? "Present" : formatDate(edu.endDate)}
                  </p>
                  {edu.description && (
                    <p className="text-[#a1a1a1]">{edu.description}</p>
                  )}
                </div>
                
                <div className="flex gap-2">
                  <button className="text-[#a1a1a1] hover:text-white p-2">
                    <Pencil className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button 
                    onClick={() => handleDelete(edu.id)}
                    className="text-[#a1a1a1] hover:text-[#dc2626] p-2"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}