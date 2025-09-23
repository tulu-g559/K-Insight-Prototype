'use server';

/**
 * @fileOverview Implements semantic document search using Genkit and Gemini.
 *
 * - semanticDocumentSearch - A function that takes a search query and returns relevant document summaries.
 * - SemanticDocumentSearchInput - The input type for the semanticDocumentSearch function.
 * - SemanticDocumentSearchOutput - The return type for the semanticDocumentSearch function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SemanticDocumentSearchInputSchema = z.object({
  query: z.string().describe('The search query string.'),
});
export type SemanticDocumentSearchInput = z.infer<typeof SemanticDocumentSearchInputSchema>;

const SemanticDocumentSearchOutputSchema = z.object({
  results: z.array(
    z.object({
      documentId: z.string().describe('The ID of the document.'),
      summary: z.string().describe('A summary of the document.'),
      relevanceScore: z.number().describe('The relevance score of the document to the query.'),
    })
  ).describe('A list of search results, sorted by relevance.'),
});
export type SemanticDocumentSearchOutput = z.infer<typeof SemanticDocumentSearchOutputSchema>;

export async function semanticDocumentSearch(input: SemanticDocumentSearchInput): Promise<SemanticDocumentSearchOutput> {
  return semanticDocumentSearchFlow(input);
}

const getRelevantDocuments = ai.defineTool(
  {
    name: 'getRelevantDocuments',
    description: 'Retrieves relevant documents from the database based on a search query.',
    inputSchema: z.object({
      query: z.string().describe('The search query string.'),
    }),
    outputSchema: z.array(
      z.object({
        documentId: z.string().describe('The ID of the document.'),
        summary: z.string().describe('A summary of the document.'),
      })
    ).
describe('A list of relevant documents with their IDs and summaries.'),
  },
  async (input) => {
    // TODO: Implement the actual database retrieval logic here.
    // This is a placeholder that returns some dummy data.
    // Replace this with actual database query logic using, e.g., Pinecone or a Firestore semantic search.
    console.log("Searching database for: " + input.query);
    return [
      {
        documentId: '123',
        summary: 'This document is about HR policies.',
      },
      {
        documentId: '456',
        summary: 'This document is about Engineering projects.',
      },
    ];
  }
);

const searchPrompt = ai.definePrompt({
  name: 'semanticDocumentSearchPrompt',
  tools: [getRelevantDocuments],
  input: {schema: SemanticDocumentSearchInputSchema},
  output: {schema: SemanticDocumentSearchOutputSchema},
  prompt: `You are an AI assistant helping users find relevant documents based on their search queries.\n
  The user has provided the following search query: {{{query}}}\n
  I have a tool that can get relevant documents from the database. Use it to get the relevant documents and return them to the user.\n
  Ensure that the documentId, summary and relevanceScore are populated for each document.\n
  Format the output as a JSON object that conforms to the following schema:\n  ${SemanticDocumentSearchOutputSchema.description}\n  ${JSON.stringify(SemanticDocumentSearchOutputSchema.shape, null, 2)}
  `,
});

const semanticDocumentSearchFlow = ai.defineFlow(
  {
    name: 'semanticDocumentSearchFlow',
    inputSchema: SemanticDocumentSearchInputSchema,
    outputSchema: SemanticDocumentSearchOutputSchema,
  },
  async input => {
    const {output} = await searchPrompt(input);
    // Assign a dummy relevance score for now.
    const resultsWithRelevance = output!.results.map(result => ({
      ...result,
      relevanceScore: 0.8, // Assign a static relevance score for now
    }));

    // Sort the results by relevance score (descending order).
    resultsWithRelevance.sort((a, b) => b.relevanceScore - a.relevanceScore);

    return {
      results: resultsWithRelevance,
    };
  }
);
