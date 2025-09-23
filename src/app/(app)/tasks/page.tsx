'use client';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {Badge} from '@/components/ui/badge';
import {MOCK_TASKS} from '@/lib/mock-data';
import {useAuth} from '@/hooks/use-auth';
import type {Task} from '@/types';
import Link from 'next/link';
import {format} from 'date-fns';

const statusStyles = {
    Pending: 'border-transparent bg-yellow-500/20 text-yellow-700',
    'In Progress': 'border-transparent bg-blue-500/20 text-blue-700',
    Completed: 'border-transparent bg-green-500/20 text-green-700',
}

export default function TasksPage() {
  const {user} = useAuth();
  const userTasks: Task[] = MOCK_TASKS.filter(
    task => task.assignedTo === user?.uid
  );

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">My Tasks</h1>
        <p className="text-muted-foreground">
          Actionable items assigned to you from processed documents.
        </p>
      </header>

       <div className="rounded-xl border bg-card text-card-foreground shadow">
        <Table>
            <TableHeader>
            <TableRow>
                <TableHead className="w-[100px]">Status</TableHead>
                <TableHead>Task</TableHead>
                <TableHead>Source Document</TableHead>
                <TableHead className="text-right">Due Date</TableHead>
            </TableRow>
            </TableHeader>
            <TableBody>
            {userTasks.map(task => (
                <TableRow key={task.id}>
                <TableCell>
                    <Badge variant="outline" className={statusStyles[task.status]}>{task.status}</Badge>
                </TableCell>
                <TableCell className="font-medium">{task.task}</TableCell>
                <TableCell>
                    <Link href={`/docs/${task.documentId}`} className="hover:underline text-primary">
                        {task.documentTitle}
                    </Link>
                </TableCell>
                <TableCell className="text-right">
                    {task.dueDate ? format(new Date(task.dueDate), 'MMM d, yyyy') : 'N/A'}
                </TableCell>
                </TableRow>
            ))}
             {userTasks.length === 0 && (
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                        You have no assigned tasks. Great job!
                    </TableCell>
                </TableRow>
            )}
            </TableBody>
        </Table>
       </div>
    </div>
  );
}
