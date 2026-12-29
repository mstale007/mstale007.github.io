export interface TechJobs {
  google: number;
  meta: number;
  amazon: number;
  nvidia: number;
}

export type GreStatus = 'Required' | 'Optional' | 'Not Required' | 'Recommended';

// Every `std` field is a standardized score where higher is better (cheaper, for costs).
export interface University {
  id: string;
  name: string;
  courseName: string;
  region: string;
  rankings: {
    us: number;
    qs: number;
    std: number;
  };
  costs: {
    tuitionPerYear?: number;
    totalTuition?: number;
    livingCostPerMonth: number;
    totalCostMS?: number;
    tuitionStd?: number;
    livingCostStd?: number;
  };
  jobs: {
    breakdown: TechJobs;
    employmentStd: number;
  };
  weather?: {
    score: number;
    std: number;
  };
  admissions: {
    deadline?: string;
    greStatus?: GreStatus;
    avgGre?: string;
    toeflAvg?: number;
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
}
