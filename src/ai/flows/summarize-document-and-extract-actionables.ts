'use server';
/**
 * @fileOverview Summarizes a document and extracts actionable items using Gemini.
 *
 * - summarizeDocumentAndExtractActionables - A function that handles the summarization and extraction process.
 * - SummarizeDocumentAndExtractActionablesInput - The input type for the summarizeDocumentAndExtractActionables function.
 * - SummarizeDocumentAndExtractActionablesOutput - The return type for the summarizeDocumentAndExtractActionables function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeDocumentAndExtractActionablesInputSchema = z.object({
  documentText: z.string().describe('The text content of the document to summarize and extract actionables from.'),
});
export type SummarizeDocumentAndExtractActionablesInput = z.infer<typeof SummarizeDocumentAndExtractActionablesInputSchema>;

const SummarizeDocumentAndExtractActionablesOutputSchema = z.object({
  summary: z.string().describe('A concise summary of the document.'),
  actionableItems: z.array(z.string()).describe('A list of actionable items extracted from the document.'),
  departmentTags: z.array(z.string()).describe('A list of department tags relevant to the document.'),
});
export type SummarizeDocumentAndExtractActionablesOutput = z.infer<typeof SummarizeDocumentAndExtractActionablesOutputSchema>;

export async function summarizeDocumentAndExtractActionables(input: SummarizeDocumentAndExtractActionablesInput): Promise<SummarizeDocumentAndExtractActionablesOutput> {
  return summarizeDocumentAndExtractActionablesFlow(input);
}

const summarizeDocumentAndExtractActionablesPrompt = ai.definePrompt({
  name: 'summarizeDocumentAndExtractActionablesPrompt',
  input: {schema: SummarizeDocumentAndExtractActionablesInputSchema},
  output: {schema: SummarizeDocumentAndExtractActionablesOutputSchema},
  prompt: `You are an AI assistant tasked with summarizing documents, extracting actionable items, and classifying department tags.

  Summarize the following document:
  {{documentText}}

  Based on the document, extract all actionable items. Actionable items are tasks, deadlines, compliance requirements, or any other specific actions that need to be taken.

  Also, classify the document with relevant department tags (HR, Engineering, Finance, etc.).

  Return the summary, actionable items, and department tags in the following format:
  {
    "summary": "summary of the document",
    "actionableItems": ["actionable item 1", "actionable item 2"],
    "departmentTags": ["HR", "Finance"]
  }`,
});

const summarizeDocumentAndExtractActionablesFlow = ai.defineFlow(
  {
    name: 'summarizeDocumentAndExtractActionablesFlow',
    inputSchema: SummarizeDocumentAndExtractActionablesInputSchema,
    outputSchema: SummarizeDocumentAndExtractActionablesOutputSchema,
  },
  async input => {
    const {output} = await summarizeDocumentAndExtractActionablesPrompt(input);
    return output!;
  }
);
