'use server';

/**
 * @fileOverview AI-powered student data filtering flow.
 *
 * - filterStudentsByCriteria - A function that filters student data based on multiple criteria.
 * - FilterStudentsInput - The input type for the filterStudentsByCriteria function.
 * - FilterStudentsOutput - The return type for the filterStudentsByCriteria function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const FilterStudentsInputSchema = z.object({
  criteria: z
    .string()
    .describe(
      'The criteria to filter students by.  This should be a free-form text description of the desired students.'
    ),
  studentData: z.string().describe('A list of student records to filter.'),
});
export type FilterStudentsInput = z.infer<typeof FilterStudentsInputSchema>;

const FilterStudentsOutputSchema = z.object({
  filteredStudentData: z
    .string()
    .describe('The student records that match the criteria.'),
});
export type FilterStudentsOutput = z.infer<typeof FilterStudentsOutputSchema>;

export async function filterStudentsByCriteria(
  input: FilterStudentsInput
): Promise<FilterStudentsOutput> {
  return filterStudentsByCriteriaFlow(input);
}

const prompt = ai.definePrompt({
  name: 'filterStudentsPrompt',
  input: {schema: FilterStudentsInputSchema},
  output: {schema: FilterStudentsOutputSchema},
  prompt: `You are an AI assistant that filters student data based on specified criteria.  The
student data is provided as a string. The criteria is a free-form description of the students to select.
Return only the records that match the specified criteria.

Criteria: {{{criteria}}}
Student Data: {{{studentData}}}`,
});

const filterStudentsByCriteriaFlow = ai.defineFlow(
  {
    name: 'filterStudentsByCriteriaFlow',
    inputSchema: FilterStudentsInputSchema,
    outputSchema: FilterStudentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
