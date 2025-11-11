export type Impact = "low" | "medium" | "high";

export const TargetAreas = [
  "Recruitment",
  "CEO",
  "Scheduling",
  "Field Ops",
  "QC",
  "Account Management",
  "Technology",
  "Other"
] as const;

export type TargetArea = typeof TargetAreas[number];

export type ProblemStatement = {
  id: string;
  statement: string;
  impact: Impact;
  targetArea: TargetArea;
  sourceArea: string;
  affectedAreas: string;
  discussionNotes: string;
};

export type PrioritizedProblemStatement = ProblemStatement & {
  priorityScore?: number;
  rationale?: string;
};
