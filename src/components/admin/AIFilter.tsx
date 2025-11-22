"use client";

import { useFormState, useFormStatus } from "react-dom";
import { filterStudentsAction } from "@/lib/actions";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { Filter, RotateCcw } from "lucide-react";
import type { Student } from "@/lib/definitions";

type AIFilterProps = {
  onFilter: (filteredData: Student[] | null) => void;
  resetFilters: () => void;
};

const initialState = {
  message: null,
  errors: null,
  filteredStudents: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? "Filtering..." : <><Filter className="mr-2" /> Filter Students</>}
    </Button>
  );
}

export function AIFilter({ onFilter, resetFilters }: AIFilterProps) {
  const [state, formAction] = useFormState(filterStudentsAction, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.message) {
        if(state.errors || !state.filteredStudents) {
            toast({
                title: 'Error',
                description: state.message,
                variant: 'destructive',
            });
        }
    }
    if (state.filteredStudents) {
      onFilter(state.filteredStudents);
    }
  }, [state, onFilter, toast]);
  
  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Dynamic Student Filter</CardTitle>
        <CardDescription>
          Use natural language to filter student data. For example: "Show me all mechanical engineering students" or "Find students who registered after July 22nd".
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form action={formAction} className="space-y-4">
          <Textarea
            name="criteria"
            placeholder="Enter filtering criteria..."
            required
            className="min-h-[80px]"
          />
          <div className="flex flex-col sm:flex-row gap-2">
            <SubmitButton />
            <Button type="button" variant="outline" onClick={resetFilters} className="w-full sm:w-auto">
              <RotateCcw className="mr-2"/>
              Reset
            </Button>
          </div>
          {state?.message && !state.filteredStudents && (
             <p className="text-sm text-destructive pt-2">{state.message}</p>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
