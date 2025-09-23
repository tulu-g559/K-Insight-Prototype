import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {Badge} from '@/components/ui/badge';
import { FileUp, Users, Workflow, BarChartHorizontal } from 'lucide-react';
import { MOCK_DOCUMENTS } from '@/lib/mock-data';

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
        <p className="text-muted-foreground">
          Manage users, monitor system activity, and configure settings.
        </p>
      </header>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Documents</CardTitle>
            <FileUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_DOCUMENTS.length}</div>
            <p className="text-xs text-muted-foreground">+5 since last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">+3 active now</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">AI Pipeline Status</CardTitle>
            <Workflow className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">Operational</div>
            <p className="text-xs text-muted-foreground">All systems normal</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Processing Queue</CardTitle>
            <BarChartHorizontal className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">2</div>
            <p className="text-xs text-muted-foreground">Documents pending OCR</p>
          </CardContent>
        </Card>
      </div>

       <div className="rounded-xl border bg-card text-card-foreground shadow">
        <CardHeader>
            <CardTitle>Recent User Activity</CardTitle>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                    <TableHead>User</TableHead>
                    <TableHead>Action</TableHead>
                    <TableHead>Document</TableHead>
                    <TableHead className="text-right">Timestamp</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    <TableRow>
                        <TableCell className="font-medium">Priya Sharma</TableCell>
                        <TableCell><Badge variant="secondary">Approved</Badge></TableCell>
                        <TableCell>Q3 Financial Report</TableCell>
                        <TableCell className="text-right">2 minutes ago</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">Anil Kumar</TableCell>
                        <TableCell><Badge variant="outline">Commented</Badge></TableCell>
                        <TableCell>New HR Onboarding Policy</TableCell>
                        <TableCell className="text-right">15 minutes ago</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">Admin</TableCell>
                        <TableCell><Badge>Uploaded</Badge></TableCell>
                        <TableCell>Project Phoenix Architecture</TableCell>
                        <TableCell className="text-right">1 hour ago</TableCell>
                    </TableRow>
                    <TableRow>
                        <TableCell className="font-medium">Sunita Devi</TableCell>
                        <TableCell><Badge variant="destructive">Flagged</Badge></TableCell>
                        <TableCell>Vendor Contract Renewal</TableCell>
                        <TableCell className="text-right">3 hours ago</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </CardContent>
       </div>
    </div>
  );
}
