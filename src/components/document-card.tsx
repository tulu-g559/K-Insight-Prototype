import type {Document} from '@/types';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {Badge} from '@/components/ui/badge';
import {Button} from '@/components/ui/button';
import {
  CheckCircle,
  AlertTriangle,
  Send,
  MessageSquare,
  ListTodo,
  FileText,
} from 'lucide-react';
import {format} from 'date-fns';

type UrgencyStyle = {
  className: string;
  icon?: React.ReactNode;
};

const urgencyStyles: Record<Document['urgency'], UrgencyStyle> = {
  High: {className: 'bg-destructive/20 text-destructive-foreground border-destructive/50'},
  Medium: {className: 'bg-accent/20 text-accent-foreground border-accent/50'},
  Low: {className: 'bg-secondary text-secondary-foreground border-secondary'},
};

export function DocumentCard({document}: {document: Document}) {
  const urgencyStyle = urgencyStyles[document.urgency];

  return (
    <Card className="flex flex-col">
      <CardHeader>
        <CardTitle className="tracking-tight">{document.title}</CardTitle>
        <CardDescription>
          Uploaded by {document.uploader.name} to {document.department} on{' '}
          {format(new Date(document.uploadTimestamp), 'MMM d, yyyy')}
        </CardDescription>
        <div className="pt-2">
            <Badge variant="outline" className={`font-normal ${urgencyStyle.className}`}>
            <div className="flex items-center gap-2">
                <span className={`h-2 w-2 rounded-full ${urgencyStyle.className.split(' ')[0]}`}></span>
                {document.urgency} Urgency
            </div>
            </Badge>
        </div>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div>
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <FileText className="h-4 w-4" />
            Summary
          </h4>
          <p className="text-sm text-muted-foreground line-clamp-4">
            {document.summary}
          </p>
        </div>
        <div>
          <h4 className="mb-2 flex items-center gap-2 text-sm font-semibold">
            <ListTodo className="h-4 w-4" />
            Actionable Items
          </h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            {document.actionableItems.slice(0, 2).map((item, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                <span className="flex-1">{item}</span>
              </li>
            ))}
            {document.actionableItems.length > 2 && (
                <li className='text-xs font-medium'>+ {document.actionableItems.length - 2} more...</li>
            )}
          </ul>
        </div>
      </CardContent>
      <CardFooter className="flex flex-wrap justify-start gap-1">
        <Button variant="ghost" size="sm">
          <CheckCircle />
          Approve
        </Button>
        <Button variant="ghost" size="sm">
          <AlertTriangle />
          Flag
        </Button>
        <Button variant="ghost" size="sm">
          <Send />
          Forward
        </Button>
        <Button variant="ghost" size="sm">
          <MessageSquare />
          Comment
        </Button>
      </CardFooter>
    </Card>
  );
}
