export interface Testimonial {
  id: number;
  name: string;
  role: string;
  image: string;
}

export type ServiceType =
  | 'daily-job-updates'
  | 'ai-resume-builder'
  | 'ai-mock-interview'
  | 'interview-prep';
