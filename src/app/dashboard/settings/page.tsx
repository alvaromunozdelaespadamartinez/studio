
import { Settings } from 'lucide-react';
import { AmazonConnection } from './_components/amazon-connection';

export default function SettingsPage() {
  return (
    <div className="container mx-auto max-w-4xl space-y-8 p-4 sm:p-6 lg:p-8">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight font-headline text-foreground flex items-center gap-3">
          <Settings className="h-8 w-8" />
          Settings
        </h1>
        <p className="text-lg text-muted-foreground">
          Manage your account and integration settings.
        </p>
      </div>

      <div className="space-y-8">
         <AmazonConnection />
      </div>

    </div>
  );
}
