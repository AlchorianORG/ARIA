export type VerificationStatus =
  | "unverified"
  | "generating"
  | "answering"
  | "submitted"
  | "verified"
  | "rejected";

export interface Project {
  id: string;
  title: string;
  description: string;
  technologies: string[];
  role: string;
  startDate: string;
  endDate?: string;
  liveUrl?: string;
  repoUrl?: string;
  verificationStatus?: VerificationStatus;
  verificationAttemptId?: string;
  verificationScore?:number;
  feedback?: string;
  ariaRecommendations?: string[];
}
