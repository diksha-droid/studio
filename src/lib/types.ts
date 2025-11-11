export const Teams = [
  "Leadership",
  "Recruitment",
  "QC",
  "Scheduling",
  "Field Ops",
  "Account Management",
] as const;

export type Team = typeof Teams[number];

export const BusinessMetrics = [
  "Reduce cost",
  "Increase customer satisfaction",
  "Increase revenue",
  "Reduce time",
  "Improve quality",
  "Improve productivity",
] as const;

export type BusinessMetric = typeof BusinessMetrics[number];

export const UrgencyLevels = ["Low", "Medium", "High"] as const;

export type Urgency = typeof UrgencyLevels[number];

export type ProblemStatement = {
  id: string;
  title: string;
  description: string;
  sourceTeam: Team;
  affectedTeams: Team[];
  businessMetrics: BusinessMetric[];
  impactScore: number;
  urgency: Urgency;
  discussionNotes?: string;
};

export type PrioritizedProblemStatement = ProblemStatement & {
  priorityScore?: number;
  rationale?: string;
};
