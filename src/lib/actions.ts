"use server";

import { z } from "zod";
import { filterStudentsByCriteria } from "@/ai/flows/filter-students-by-criteria";
import { students } from "./data";
import type { Student } from "./definitions";

const FilterSchema = z.object({
  criteria: z.string().min(1, "Criteria cannot be empty"),
});

export async function filterStudentsAction(prevState: any, formData: FormData) {
  try {
    const validatedFields = FilterSchema.safeParse({
      criteria: formData.get('criteria'),
    });

    if (!validatedFields.success) {
      return {
        message: 'Invalid input.',
        errors: validatedFields.error.flatten().fieldErrors,
        filteredStudents: null,
      };
    }

    const { criteria } = validatedFields.data;
    
    // In a real app, you would fetch this from the database.
    const studentDataString = JSON.stringify(students, null, 2);

    const result = await filterStudentsByCriteria({
      criteria,
      studentData: studentDataString,
    });
    
    // The AI returns a string, so we need to parse it.
    // This can be brittle. A more robust solution might have the AI return structured JSON with a specific schema.
    const filteredData: Student[] = JSON.parse(result.filteredStudentData);

    return {
      message: 'Successfully filtered students.',
      errors: null,
      filteredStudents: filteredData,
    };
  } catch (error) {
    console.error(error);
    // This could be a JSON parsing error from the AI output
    if (error instanceof SyntaxError) {
        return {
            message: 'AI returned an invalid format. Please try a different query.',
            errors: null,
            filteredStudents: null,
        }
    }
    return {
      message: 'An unexpected error occurred.',
      errors: null,
      filteredStudents: null,
    };
  }
}
