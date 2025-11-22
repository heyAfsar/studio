"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { Student } from "@/lib/definitions";
import { format } from "date-fns";

type StudentTableProps = {
  students: Student[];
};

export function StudentTable({ students }: StudentTableProps) {
  const getBadgeVariant = (background: Student['background']) => {
    switch (background) {
      case 'Computer Science':
        return 'default';
      case 'Mechanical':
        return 'secondary';
      case 'Electrical':
        return 'destructive';
      default:
        return 'outline';
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Student Registrations</CardTitle>
        <CardDescription>A list of students registered for the workshop.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="border rounded-md">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Background</TableHead>
                <TableHead className="text-right">Registered On</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {students.length > 0 ? (
                students.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>
                      <Badge variant={getBadgeVariant(student.background)}>{student.background}</Badge>
                    </TableCell>
                    <TableCell className="text-right">
                      {format(new Date(student.registeredAt), "PPP")}
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="h-24 text-center">
                    No results found.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
