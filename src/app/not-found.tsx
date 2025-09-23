import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { SearchX } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background text-foreground">
      <div className="text-center">
        <SearchX className="mx-auto h-24 w-24 text-primary" />
        <h1 className="mt-8 text-6xl font-bold tracking-tight">404</h1>
        <p className="mt-4 text-xl text-muted-foreground">
          Oops! The page you're looking for could not be found.
        </p>
        <p className="mt-2 text-muted-foreground">
          It might have been moved or deleted.
        </p>
        <Button asChild className="mt-8">
          <Link href="/dashboard">Go to Dashboard</Link>
        </Button>
      </div>
    </div>
  );
}
