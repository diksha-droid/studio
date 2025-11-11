"use server";

import { assignPriorityScores } from "@/ai/flows/assign-priority-scores";
import { PrioritizedProblemStatement } from "@/lib/types";

export async function getPrioritizedStatements(
  problems: PrioritizedProblemStatement[]
): Promise<PrioritizedProblemStatement[]> {
  if (problems.length === 0) {
    return [];
  }

  const aiInput = {
    problemStatements: problems.map(p => ({
      title: p.title,
      description: p.description,
      sourceTeam: p.sourceTeam,
      affectedTeams: p.affectedTeams,
      businessMetrics: p.businessMetrics,
      impactScore: p.impactScore,
      urgency: p.urgency,
      discussionNotes: p.discussionNotes,
    })),
  };

  try {
    const result = await assignPriorityScores(aiInput);
    
    const prioritizedMap = new Map(result.prioritizedStatements.map(p => [p.title, p]));

    const updatedProblems = problems.map(originalProblem => {
      const prioritizedData = prioritizedMap.get(originalProblem.title);
      if (prioritizedData) {
        return {
          ...originalProblem,
          priorityScore: prioritizedData.priorityScore,
          rationale: prioritizedData.rationale,
        };
      }
      return originalProblem;
    });

    return updatedProblems;
  } catch (error) {
    console.error("Error calling assignPriorityScores AI flow:", error);
    throw new Error("Failed to prioritize statements with AI.");
  }
}
