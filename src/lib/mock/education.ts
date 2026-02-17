export interface Education {
  id: string;
  degree: string;
  institution: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  current: boolean;
  description: string;
}

export const educationMockData: Education[] = [
  {
    id: "1",
    degree: "Bachelor of Technology",
    institution: "XYZ University",
    fieldOfStudy: "Computer Science & Engineering",
    startDate: "2019-08",
    endDate: "2023-05",
    current: false,
    description:
      "Graduated with a focus on Mechatronics and Software Development. Completed projects on web development and robotics.",
  },
  {
    id: "2",
    degree: "Master of Science",
    institution: "ABC Institute of Technology",
    fieldOfStudy: "Computer Science Engineering",
    startDate: "2023-08",
    endDate: "",
    current: true,
    description:
      "Currently pursuing research in AI-based Intrusion Detection Systems and advanced web technologies.",
  },
  {
    id: "3",
    degree: "High School Diploma",
    institution: "Central High School",
    fieldOfStudy: "Science Stream",
    startDate: "2017-06",
    endDate: "2019-05",
    current: false,
    description: "Specialized in Mathematics, Physics, and Computer Science.",
  },
];
