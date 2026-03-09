"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { FileText, ArrowRight } from "lucide-react";
import { Field, FieldLabel, FieldDescription } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Reveal } from "@/utils/Reveal";
import { analyze } from "@/lib/api/ats";
import ATSLoader from "@/utils/ATSLoader";
import { showError } from "@/lib/toast";
import { trackEvent } from "@/utils/analytics";

const JobDescription = () => {

  useEffect(() => {
    trackEvent("ats_page_view", "page", "ats_tool");
  }, []);

  const router = useRouter();

  const [jobDescription, setJobDescription] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);


  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    trackEvent("resume_uploaded", "engagement", "ats_tool");
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== "application/pdf") {
      alert("Only PDF files are allowed.");
      e.target.value = "";
      return;
    }

    setResumeFile(file);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    trackEvent("ats_analyze_click", "conversion", "ats_analysis");

    if (!jobDescription || !resumeFile) {
      alert("Please provide both Job Description and Resume.");
      return;
    }

    try {
      setLoading(true);

      const result = await analyze(jobDescription, resumeFile);

      // Store result temporarily for result page
      sessionStorage.setItem("atsResult", JSON.stringify(result));

      router.push("/result");
    } catch (error: unknown) {
      if (error instanceof Error) {
        showError(error.message);
      }
      else {
        showError("Something went wrong");
      }
      setLoading(false);
    }
  };

  // 🔥 Full screen loader state
  if (loading) {
    return (
      <ATSLoader />
      // <div className="min-h-screen flex flex-col items-center justify-center bg-black">
      //   <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-blue-500" />
      //   <p className="mt-6 text-neutral-400 text-lg">
      //     Analyzing your resume...
      //   </p>
      //   <p className="text-neutral-600 text-sm mt-2">
      //     Extracting skills and comparing keywords
      //   </p>
      // </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full max-w-5xl mx-auto space-y-8 px-5 md:px-20 py-12"
    >
      <Reveal>
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-lg bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
              <FileText className="w-5 h-5 text-violet-400" />
            </div>
            <h2 className="text-2xl font-light">Job Description</h2>
          </div>

          <div className="space-y-4">
            <Label
              htmlFor="job-description"
              className="block text-neutral-300"
            >
              Paste the full job description
            </Label>

            <Textarea
              id="job-description"
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste job description here..."
              className="min-h-80 md:min-h-[400px] bg-neutral-950/50 border-neutral-700 focus:border-violet-500"
              required
            />
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="bg-neutral-900/50 border border-neutral-800 rounded-2xl p-8 space-y-6">
          <Field>
            <FieldLabel htmlFor="resume">Resume</FieldLabel>
            <Input
              id="resume"
              type="file"
              accept="application/pdf"
              onChange={handleFileChange}
              className="cursor-pointer"
              required
            />
            <FieldDescription>
              Select a Resume to upload (PDF only)
            </FieldDescription>
          </Field>

          <div className="flex items-center justify-center md:justify-end">
            <Button
              type="submit"
              size="lg"
              className="bg-blue-500 hover:bg-blue-600 text-white group"
              disabled={!resumeFile || !jobDescription}
            >
              Analyze Compatibility
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </Reveal>
    </form>
  );
};

export default JobDescription;