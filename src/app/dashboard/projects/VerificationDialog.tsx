import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface Props {
  open: boolean;
  onClose: () => void;
  questions: string[];
  onSubmit: (answers: string[]) => void;
}

export function VerificationDialog({ open, onClose, questions, onSubmit }: Props) {
  const [answers, setAnswers] = useState<string[]>(Array(questions.length).fill(""));

  const handleAnswerChange = (index: number, value: string) => {
    const newAnswers = [...answers];
    newAnswers[index] = value;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    onSubmit(answers);
    setAnswers(Array(questions.length).fill(""));
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="bg-[#141414] text-white sm:max-w-[600px] max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Project Verification</DialogTitle>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          {questions.map((q, i) => (
            <div key={i}>
              <p className="text-sm text-[#a1a1a1] mb-1">{q}</p>
              <textarea
                value={answers[i]}
                onChange={e => handleAnswerChange(i, e.target.value)}
                className="w-full p-2 bg-[#1f1f1f] text-white border border-[#262626] rounded-md"
              />
            </div>
          ))}
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button onClick={handleSubmit}>Submit Answers</Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
