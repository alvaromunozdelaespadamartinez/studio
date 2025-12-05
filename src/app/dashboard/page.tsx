
'use client';

import { useAuth } from '@/hooks/use-auth';
import { Dashboard } from '@/components/dashboard/dashboard';
import { Loader } from '@/components/shared/loader';

export default function DashboardPage() {
  const { user, loading } = useAuth();

  if (loading || !user) {
    return (
      <div className="flex h-[calc(100vh-10rem)] items-center justify-center">
        <Loader className="h-10 w-10" />
      </div>
    );
  }

  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <Dashboard user={user} />
    </div>
  );
}
