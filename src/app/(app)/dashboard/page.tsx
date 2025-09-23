'use client';
import {DocumentCard} from '@/components/document-card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {useAuth} from '@/hooks/use-auth';
import {MOCK_DOCUMENTS} from '@/lib/mock-data';
import type {Document} from '@/types';
import {formatDistanceToNow} from 'date-fns';
import { Activity, BarChart, FileText } from 'lucide-react';
import { motion } from 'framer-motion';


export default function DashboardPage() {
  const {user} = useAuth();

  const documents: Document[] = MOCK_DOCUMENTS;

  if (user?.role === 'Admin') {
    return <AdminDashboard documents={documents} />;
  }
  
  const userDocuments = documents.filter(doc => {
    if (user?.role === 'Manager') {
      return true;
    }
    if (user?.role === 'Department User') {
      // A real app would have department info on the user object
      const userDepartment = 'Engineering'; 
      return doc.department === userDepartment;
    }
    return false;
  });


  return (
    <div className="space-y-6">
      <motion.header 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, {user?.name}. Here's your document overview.
        </p>
      </motion.header>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {userDocuments.map((doc, i) => (
          <motion.div
            key={doc.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
          >
            <DocumentCard document={doc} />
          </motion.div>
        ))}
        {userDocuments.length === 0 && (
          <div className="col-span-full flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 py-24 text-center">
              <FileText className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No Documents Found</h3>
              <p className="mb-4 mt-2 text-sm text-muted-foreground">
                There are no documents assigned to your department yet.
              </p>
          </div>
        )}
      </div>
    </div>
  );
}

function AdminDashboard({ documents }: { documents: Document[] }) {
    const { user } = useAuth();
    const cardVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: (i:number) => ({
            opacity: 1,
            y: 0,
            transition: {
                delay: i * 0.1,
                duration: 0.5
            }
        })
    };

    return (
        <div className="space-y-6">
             <motion.header
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
             >
                <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
                <p className="text-muted-foreground">
                System-wide monitoring and activity logs.
                </p>
            </motion.header>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                 <motion.div custom={0} variants={cardVariants} initial="hidden" animate="visible" className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Total Documents</h3>
                        <FileText className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-3xl font-bold mt-2">{documents.length}</p>
                 </motion.div>
                 <motion.div custom={1} variants={cardVariants} initial="hidden" animate="visible" className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">Uploads Today</h3>
                        <BarChart className="h-5 w-5 text-muted-foreground" />
                    </div>
                    <p className="text-3xl font-bold mt-2">12</p>
                 </motion.div>
                  <motion.div custom={2} variants={cardVariants} initial="hidden" animate="visible" className="rounded-xl border bg-card text-card-foreground shadow p-6">
                    <div className="flex items-center justify-between">
                        <h3 className="text-lg font-semibold">System Status</h3>
                        <Activity className="h-5 w-5 text-muted-foreground" />
                    </div>
                     <p className="text-3xl font-bold mt-2 flex items-center gap-2">
                        <span className="h-3 w-3 rounded-full bg-green-500 animate-pulse"></span>
                        Operational
                    </p>
                 </motion.div>
            </div>

            <motion.div
                 initial={{ opacity: 0, y: 20 }}
                 animate={{ opacity: 1, y: 0 }}
                 transition={{ duration: 0.5, delay: 0.3 }}
            >
                <h2 className="text-2xl font-bold tracking-tight mb-4">Recent Activity</h2>
                <div className="rounded-xl border bg-card text-card-foreground shadow">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Document</TableHead>
                            <TableHead>Uploader</TableHead>
                            <TableHead>Department</TableHead>
                            <TableHead className="text-right">Time</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {documents.slice(0, 5).map(doc => (
                            <TableRow key={doc.id}>
                                <TableCell className="font-medium">{doc.title}</TableCell>
                                <TableCell>{doc.uploader.name}</TableCell>
                                <TableCell>{doc.department}</TableCell>
                                <TableCell className="text-right">{formatDistanceToNow(new Date(doc.uploadTimestamp), { addSuffix: true })}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
                </div>
            </motion.div>
        </div>
    )
}
