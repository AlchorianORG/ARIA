export interface WorkExperience {
  id: string;
  role: string;
  company: string;
  employmentType: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export const workExperienceMockData: WorkExperience[] = [
  {
    id: "1",
    role: "Frontend Engineer",
    company: "Alchorian",
    employmentType: "Full-time",
    startDate: "2023-06",
    endDate: "",
    current: true,
    description:
      "Built and scaled the dashboard UI using Next.js, Tailwind CSS, and shadcn/ui. Worked closely with founders on product UX.",
  },
  {
    id: "2",
    role: "Web Developer Intern",
    company: "ERIP",
    employmentType: "Internship",
    startDate: "2022-01",
    endDate: "2022-12",
    current: false,
    description:
      "Worked on React and Vue-based internal tools, migrated frontend to Next.js for SEO improvements.",
  },
];
