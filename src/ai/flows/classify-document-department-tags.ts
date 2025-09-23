'use server';
/**
 * @fileOverview Classifies a document into relevant department tags (HR, Engineering, Finance, etc.).
 *
 * - classifyDocumentDepartmentTags - A function that classifies the document department tags.
 * - ClassifyDocumentDepartmentTagsInput - The input type for the classifyDocumentDepartmentTags function.
 * - ClassifyDocumentDepartmentTagsOutput - The return type for the classifyDocumentDepartmentTags function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ClassifyDocumentDepartmentTagsInputSchema = z.object({
  text: z.string().describe('The text content of the document to classify.'),
});
export type ClassifyDocumentDepartmentTagsInput = z.infer<typeof ClassifyDocumentDepartmentTagsInputSchema>;

const ClassifyDocumentDepartmentTagsOutputSchema = z.object({
  departments: z
    .array(z.string())
    .describe('An array of department tags relevant to the document (HR, Engineering, Finance, etc.).'),
});
export type ClassifyDocumentDepartmentTagsOutput = z.infer<typeof ClassifyDocumentDepartmentTagsOutputSchema>;

export async function classifyDocumentDepartmentTags(
  input: ClassifyDocumentDepartmentTagsInput
): Promise<ClassifyDocumentDepartmentTagsOutput> {
  return classifyDocumentDepartmentTagsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'classifyDocumentDepartmentTagsPrompt',
  input: {schema: ClassifyDocumentDepartmentTagsInputSchema},
  output: {schema: ClassifyDocumentDepartmentTagsOutputSchema},
  prompt: `You are an expert document classifier.  Given the following document text, classify it into relevant department tags (HR, Engineering, Finance, etc.).

Text: {{{text}}}

Departments:`,
});

const classifyDocumentDepartmentTagsFlow = ai.defineFlow(
  {
    name: 'classifyDocumentDepartmentTagsFlow',
    inputSchema: ClassifyDocumentDepartmentTagsInputSchema,
    outputSchema: ClassifyDocumentDepartmentTagsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
