'use client';
import {AppLayout} from '@/components/app-layout';
import {useAuth} from '@/hooks/use-auth';
import {useRouter} from 'next/navigation';
import {useEffect, useState} from 'react';
import {Skeleton} from '@/components/ui/skeleton';
import { usePathname } from 'next/navigation';

function PageLoader() {
  return (
    <div className="flex h-screen w-full items-center justify-center">
      <div className="flex flex-col items-center gap-4">
        <Skeleton className="h-12 w-12 rounded-full" />
        <div className="space-y-2">
          <Skeleton className="h-4 w-[250px]" />
          <Skeleton className="h-4 w-[200px]" />
        </div>
      </div>
    </div>
  );
}

export default function AuthenticatedLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const {user, loading: authLoading} = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [pageLoading, setPageLoading] = useState(false);

  useEffect(() => {
    if (!authLoading && !user) {
      router.replace('/login');
    }
  }, [user, authLoading, router]);

   useEffect(() => {
    const handleStart = () => setPageLoading(true);
    const handleComplete = () => setPageLoading(false);

    // We can't use next/navigation's useNavigationState because this is a layout
    // We'll fake it with a small timeout.
    handleStart();
    const timer = setTimeout(() => {
      handleComplete();
    }, 500);


    return () => {
      clearTimeout(timer);
    };
  }, [pathname]);

  if (authLoading || !user) {
    return <PageLoader />;
  }
  
  if(pageLoading) {
    return <PageLoader />;
  }

  return <AppLayout>{children}</AppLayout>;
}
