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
import { BusinessMetrics, UrgencyLevels, Teams } from '@/lib/types';

const AssignPriorityScoresInputSchema = z.object({
  problemStatements: z.array(
    z.object({
      title: z.string().describe('The problem statement title.'),
      description: z.string().optional().describe('A detailed description of the problem.'),
      sourceTeam: z.enum(Teams).describe('The team where the problem originated.'),
      affectedTeams: z.array(z.enum(Teams)).describe('The teams affected by the problem.'),
      businessMetrics: z.array(z.enum(BusinessMetrics)).describe('The business metrics affected.'),
      impactScore: z.number().min(1).max(10).describe('A score from 1-10 indicating the impact.'),
      urgency: z.enum(UrgencyLevels).describe('The urgency of the problem.'),
      discussionNotes: z.string().optional().describe('Notes from discussion with the team'),
    })
  ).describe('An array of problem statements with their attributes.'),
});
export type AssignPriorityScoresInput = z.infer<typeof AssignPriorityScoresInputSchema>;

const AssignPriorityScoresOutputSchema = z.object({
  prioritizedStatements: z.array(
    z.object({
      title: z.string().describe('The problem statement title.'),
      priorityScore: z.number().describe('The calculated priority score for the problem.'),
      rationale: z.string().describe('The reasoning behind the assigned priority score.'),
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
  prompt: `You are an expert business analyst tasked with prioritizing problem statements.

  Analyze the following problem statements and assign each a priority score from 1 to 10 (1 being the lowest, 10 being the highest).
  Provide a rationale for each score.

  Consider the impact score, urgency, number of affected teams, and business metrics when determining the priority score.
  Higher impact, higher urgency, more affected teams, and critical business metrics should result in higher scores.

  Problem Statements:
  {{#each problemStatements}}
  - Title: {{{title}}}
    Description: {{{description}}}
    Source Team: {{{sourceTeam}}}
    Affected Teams: {{#each affectedTeams}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    Business Metrics: {{#each businessMetrics}}{{{this}}}{{#unless @last}}, {{/unless}}{{/each}}
    Impact Score: {{{impactScore}}}
    Urgency: {{{urgency}}}
    Discussion Notes: {{{discussionNotes}}}
  {{/each}}

  Return the prioritized statements with the priority score and rationale for each.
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
