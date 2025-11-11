'use server';

/**
 * @fileOverview Automatically assigns priority scores to problem statements based on impact, target area, source, and affected areas.
 *
 * - assignPriorityScores - A function that assigns priority scores to problem statements.
 * - AssignPriorityScoresInput - The input type for the assignPriorityScores function.
 * - AssignPriorityScoresOutput - The return type for the assignPriorityScores function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AssignPriorityScoresInputSchema = z.object({
  problemStatements: z.array(
    z.object({
      statement: z.string().describe('The problem statement.'),
      impact: z.enum(['low', 'medium', 'high']).describe('The impact of the problem on the business.'),
      targetArea: z.string().describe('The target area affected by the problem.'),
      sourceArea: z.string().describe('The source area of the problem.'),
      affectedAreas: z.string().describe('The affected areas of the problem.'),
      discussionNotes: z.string().optional().describe('Notes from discussion with the team'),
    })
  ).describe('An array of problem statements with their impact and target areas.'),
});
export type AssignPriorityScoresInput = z.infer<typeof AssignPriorityScoresInputSchema>;

const AssignPriorityScoresOutputSchema = z.object({
  prioritizedStatements: z.array(
    z.object({
      statement: z.string().describe('The problem statement.'),
      impact: z.enum(['low', 'medium', 'high']).describe('The impact of the problem on the business.'),
      targetArea: z.string().describe('The target area affected by the problem.'),
      sourceArea: z.string().describe('The source area of the problem.'),
      affectedAreas: z.string().describe('The affected areas of the problem.'),
      priorityScore: z.number().describe('The calculated priority score for the problem.'),
      rationale: z.string().describe('The reasoning behind the assigned priority score.'),
      discussionNotes: z.string().optional().describe('Notes from discussion with the team'),
    })
  ).describe('An array of problem statements with their calculated priority scores and rationales.'),
});
export type AssignPriorityScoresOutput = z.infer<typeof AssignPriorityScoresOutputSchema>;

export async function assignPriorityScores(input: AssignPriorityScoresInput): Promise<AssignPriorityScoresOutput> {
  return assignPriorityScoresFlow(input);
}

const prompt = ai.definePrompt({
  name: 'assignPriorityScoresPrompt',
  input: {schema: AssignPriorityScoresInputSchema},
  output: {schema: AssignPriorityScoresOutputSchema},
  prompt: `You are an expert business analyst tasked with prioritizing problem statements based on their impact, target area, source, and affected areas.

  Analyze the following problem statements and assign each a priority score from 1 to 10 (1 being the lowest, 10 being the highest).
  Provide a rationale for each score, explaining why you assigned that particular priority.

  Consider the impact, target area, source, and affected areas when determining the priority score. Higher impact and broader reach should result in higher scores.

  Problem Statements:
  {{#each problemStatements}}
  - Statement: {{{statement}}}
    Impact: {{{impact}}}
    Target Area: {{{targetArea}}}
    Source Area: {{{sourceArea}}}
    Affected Areas: {{{affectedAreas}}}
  {{/each}}

  Return the prioritized statements with the priority score and rationale for each.

  Output format: 
  {
    "prioritizedStatements": [
      {
        "statement": "...",
        "impact": "...",
        "targetArea": "...",
        "sourceArea": "...",
        "affectedAreas": "...",
        "priorityScore": 1-10,
        "rationale": "..."
        "discussionNotes": "..."
      }
    ]
  }
  `,
});

const assignPriorityScoresFlow = ai.defineFlow(
  {
    name: 'assignPriorityScoresFlow',
    inputSchema: AssignPriorityScoresInputSchema,
    outputSchema: AssignPriorityScoresOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
