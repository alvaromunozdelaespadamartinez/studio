
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Dashboard } from '@/components/dashboard/dashboard';
import { Loader } from '@/components/shared/loader';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !user) {
      router.push('/login');
    }
  }, [user, loading, router]);


  if (loading || !user) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <Loader className="h-10 w-10" />
      </div>
    );
  }
  
  if (!user) return null;


  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <Dashboard user={user} />
    </div>
  );
}
