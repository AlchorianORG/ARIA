'use client'
import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const WaitListSection = () => {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const [formData, setFormData] = useState({
    email: '',
    careerStage: '',
    biggestProblem: '',
    currentBehavior: '',
    willingnessToPay: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ...formData,
          email: formData.email.toLowerCase(),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || 'Something went wrong');
      }

      setSuccess(true);
      setFormData({
        email: '',
        careerStage: '',
        biggestProblem: '',
        currentBehavior: '',
        willingnessToPay: '',
      });
    } catch (error: any) {
      alert(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="relative py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-light mb-4">
            Get Early Access
          </h2>
          <p className="text-neutral-400">
            Be the first to know when the Resume Optimization Engine launches
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit}
          className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 space-y-6"
        >

          {/* Email */}
          <div className="space-y-2">
            <Label>Email</Label>
            <Input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
              className="bg-neutral-950/50 border-neutral-700 focus:border-blue-500"
              placeholder="you@example.com"
            />
          </div>

          {/* Career Stage */}
          <div className="space-y-2">
            <Label>Career Stage</Label>
            <Select
              value={formData.careerStage}
              onValueChange={(value) =>
                setFormData({ ...formData, careerStage: value })
              }
            >
              <SelectTrigger className="bg-neutral-950/50 border-neutral-700 cursor-pointer w-full">
                <SelectValue placeholder="Select your career stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="STUDENT">Student / Fresher</SelectItem>
                <SelectItem value="EARLY_PROFESSIONAL_0_2">0–2 Years</SelectItem>
                <SelectItem value="PROFESSIONAL_2_5">2–5 Years</SelectItem>
                <SelectItem value="SENIOR_5_PLUS">5+ Years</SelectItem>
                <SelectItem value="CAREER_SWITCHER">Career Switcher</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Biggest Problem */}
          <div className="space-y-2">
            <Label>Biggest Resume Problem</Label>
            <Select
              value={formData.biggestProblem}
              onValueChange={(value) =>
                setFormData({ ...formData, biggestProblem: value })
              }
            >
              <SelectTrigger className="bg-neutral-950/50 border-neutral-700 cursor-pointer w-full">
                <SelectValue placeholder="Select your biggest issue" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="NO_INTERVIEW_CALLS">Not getting interviews</SelectItem>
                <SelectItem value="ATS_REJECTION">ATS rejection</SelectItem>
                <SelectItem value="KEYWORD_OPTIMIZATION">Keyword optimization confusion</SelectItem>
                <SelectItem value="STRUCTURE_CONFUSION">Structure confusion</SelectItem>
                <SelectItem value="MANY_APPLICATIONS_NO_RESPONSE">No response after applying</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Current Behavior */}
          <div className="space-y-2">
            <Label>How do you currently improve your resume?</Label>
            <Select
              value={formData.currentBehavior}
              onValueChange={(value) =>
                setFormData({ ...formData, currentBehavior: value })
              }
            >
              <SelectTrigger className="bg-neutral-950/50 border-neutral-700 cursor-pointer w-full">
                <SelectValue placeholder="Select your method" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="USE_CHATGPT">Use ChatGPT</SelectItem>
                <SelectItem value="USE_ONLINE_TOOLS">Use online tools</SelectItem>
                <SelectItem value="DONT_OPTIMIZE">Don’t optimize</SelectItem>
                <SelectItem value="PAY_SOMEONE">Pay someone</SelectItem>
                <SelectItem value="REUSE_SAME_RESUME">Reuse same resume</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Willingness To Pay */}
          <div className="space-y-2">
            <Label>Would you pay for a better resume engine?</Label>
            <Select
              value={formData.willingnessToPay}
              onValueChange={(value) =>
                setFormData({ ...formData, willingnessToPay: value })
              }
            >
              <SelectTrigger className="bg-neutral-950/50 border-neutral-700 cursor-pointer w-full ">
                <SelectValue placeholder="Select option" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="FREE_ONLY">Only free tools</SelectItem>
                <SelectItem value="UNDER_5_GBP">Under £5/month</SelectItem>
                <SelectItem value="BETWEEN_5_15_GBP">£5–15/month</SelectItem>
                <SelectItem value="ONE_TIME_PREMIMIUM">One-time premium</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white"
            size="lg"
          >
            {loading ? 'Submitting...' : 'Join Waitlist'}
          </Button>

          {success && (
            <p className="text-green-500 text-center text-sm">
              You’re on the list. We’ll notify you at launch.
            </p>
          )}

          <p className="text-xs text-neutral-500 text-center">
            No spam. Early access only.
          </p>
        </motion.form>
      </div>
    </section>
  );
};

export default WaitListSection;