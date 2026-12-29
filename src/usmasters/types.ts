export interface TechJobs {
  google?: number;
  meta?: number;
  amazon?: number;
  nvidia?: number;
}

export const GRE_STATUSES = ['Required', 'Recommended', 'Optional', 'Not Required'] as const;
export type GreStatus = (typeof GRE_STATUSES)[number];

export interface University {
  id: string;
  name: string;
  courseName: string;
  region: string;
  rankings: {
    us?: number;
    qs?: number;
  };
  costs: {
    tuitionPerYear?: number;
    years?: number;
    /** Set only when the published total differs from tuition × years. */
    totalTuition?: number;
    livingCostPerMonth?: number;
  };
  jobs: TechJobs;
  weather?: number;
  admissions: {
    deadline?: string;
    greStatus?: GreStatus;
    avgGre?: string;
    toeflMin?: number;
    minGpa?: string;
    requiredDocuments?: string;
  };
  funding: {
    feeWaiverPercent?: string;
    scholarships?: string;
    scholarshipLinks?: string;
    scholarshipDeadline?: string;
  };
  links: {
    official?: string;
    other?: string;
  };
  note?: string;
}
