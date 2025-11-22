"use client";

import { AIFilter } from "@/components/admin/AIFilter";
import { StudentTable } from "@/components/admin/StudentTable";
import { students as allStudents } from "@/lib/data";
import type { Student } from "@/lib/definitions";
import { useState, useCallback } from "react";

export default function AdminDashboardPage() {
  const [filteredStudents, setFilteredStudents] = useState<Student[]>(allStudents);

  const handleFilter = useCallback((data: Student[] | null) => {
    // The AI might return student objects that don't match our strict schema (e.g., date as string).
    // Let's re-map it to ensure consistency with our original data by matching on email.
    if (data) {
        const studentMap = new Map(allStudents.map(s => [s.email, s]));
        const reconstitutedData = data.map(aiStudent => studentMap.get(aiStudent.email)).filter(Boolean) as Student[];
        setFilteredStudents(reconstitutedData);
    } else {
        setFilteredStudents([]);
    }
  }, []);

  const resetFilters = useCallback(() => {
    setFilteredStudents(allStudents);
  }, []);

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold font-headline">Admin Dashboard</h1>
      <div className="grid gap-6 md:grid-cols-3">
        <div className="md:col-span-1">
            <AIFilter onFilter={handleFilter} resetFilters={resetFilters} />
        </div>
        <div className="md:col-span-2">
            <StudentTable students={filteredStudents} />
        </div>
      </div>
    </div>
  );
}
