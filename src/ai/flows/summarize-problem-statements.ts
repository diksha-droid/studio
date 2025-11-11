'use server';

/**
 * @fileOverview Summarizes problem statements and discussion notes from a stakeholder meeting.
 *
 * - summarizeProblemStatements - A function that summarizes the discussion notes and problem statements.
 * - SummarizeProblemStatementsInput - The input type for the summarizeProblemStatements function.
 * - SummarizeProblemStatementsOutput - The return type for the summarizeProblemStatements function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeProblemStatementsInputSchema = z.object({
  discussionNotes: z
    .string()
    .describe('The notes taken during the stakeholder discussion.'),
  problemStatements: z
    .string()
    .describe(
      'A list of problem statements identified during the stakeholder meeting.'
    ),
});
export type SummarizeProblemStatementsInput =
  z.infer<typeof SummarizeProblemStatementsInputSchema>;

const SummarizeProblemStatementsOutputSchema = z.object({
  summary: z.string().describe('A summary of the problem statements and discussion notes.'),
});
export type SummarizeProblemStatementsOutput =
  z.infer<typeof SummarizeProblemStatementsOutputSchema>;

export async function summarizeProblemStatements(
  input: SummarizeProblemStatementsInput
): Promise<SummarizeProblemStatementsOutput> {
  return summarizeProblemStatementsFlow(input);
}

const summarizeProblemStatementsPrompt = ai.definePrompt({
  name: 'summarizeProblemStatementsPrompt',
  input: {schema: SummarizeProblemStatementsInputSchema},
  output: {schema: SummarizeProblemStatementsOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing stakeholder meeting notes and identified problem statements.

  Please provide a concise summary of the key issues and decisions made, focusing on the problem statements and relevant discussion points.

  Discussion Notes: {{{discussionNotes}}}
  Problem Statements: {{{problemStatements}}}`,
});

const summarizeProblemStatementsFlow = ai.defineFlow(
  {
    name: 'summarizeProblemStatementsFlow',
    inputSchema: SummarizeProblemStatementsInputSchema,
    outputSchema: SummarizeProblemStatementsOutputSchema,
  },
  async input => {
    const {output} = await summarizeProblemStatementsPrompt(input);
    return output!;
  }
);
