
'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle, CheckCircle, ExternalLink, Loader2 } from 'lucide-react';
import { generateAmazonAuthUrl } from '@/app/actions';
import { useAuth } from '@/hooks/use-auth';
import { useToast } from '@/hooks/use-toast';

// This is a mock hook. In a real implementation, this would fetch the user's connection status from Firestore.
const useAmazonConnectionStatus = () => {
  const [status, setStatus] = useState<'connected' | 'not_connected' | 'loading'>('not_connected');
  return { status, setStatus };
};

function AmazonIcon(props: React.SVGProps<SVGSVGElement>) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
            <path d="M12.48,16.59c-2.32,0-4.32-1.2-5.46-3.13L2.5,15.19C4.34,18.57,8.08,21,12.48,21c4.4,0,8.14-2.43,9.97-5.81l-4.52-1.73C16.8,15.39,14.8,16.59,12.48,16.59z M21.08,8.23c-0.23-0.89-0.53-1.73-0.89-2.5l-4.57,1.83c0.3,0.61,0.55,1.26,0.76,1.96L21.08,8.23z M3.8,5.73C3.45,6.5,3.15,7.34,2.92,8.23l4.7,1.29c0.2-0.7,0.46-1.35,0.76-1.96L3.8,5.73z M12.24,3C7.5,3,3.53,5.6,1.48,9.63l4.5,1.7C7.3,8.79,9.54,7.2,12.24,7.2c2.7,0,4.94,1.59,6.26,4.13l4.5-1.7C20.95,5.6,16.98,3,12.24,3z"/>
        </svg>
    )
}

export function AmazonConnection() {
  const { status, setStatus } = useAmazonConnectionStatus();
  const [isLoading, setIsLoading] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  const handleConnect = async () => {
    if (!user) {
        toast({ title: "Authentication Error", description: "You must be logged in to connect your Amazon account.", variant: "destructive"});
        return;
    }
    setIsLoading(true);
    
    const result = await generateAmazonAuthUrl(user.uid);

    if (result.error) {
        toast({ title: "Error", description: result.error, variant: "destructive"});
        setIsLoading(false);
    } else if (result.url) {
        // Redirect the user to Amazon's authorization page
        window.location.href = result.url;
    }
  };
  
    const handleDisconnect = async () => {
    setIsLoading(true);
    // In a real application, you would call a server action to delete the stored tokens.
    setTimeout(() => {
        setStatus('not_connected');
        setIsLoading(false);
    }, 1000);
  };

  return (
    <Card className="shadow-lg rounded-xl">
      <CardHeader>
        <CardTitle className="font-headline text-2xl flex items-center gap-3">
            <AmazonIcon className="h-6 w-6 text-[#FF9900]" />
            Amazon SP-API Connection
        </CardTitle>
        <CardDescription className="text-base">
          Connect your Amazon Seller Central account to enable real-time data synchronization and workflow automation.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {status === 'not_connected' && (
          <>
            <Alert>
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Action Required</AlertTitle>
                <AlertDescription>Your Amazon account is not connected. Connect it now to unlock the full potential of KeettIA.</AlertDescription>
            </Alert>
            <div className="flex justify-start">
                 <Button onClick={handleConnect} disabled={isLoading} size='lg' className="bg-[#FF9900] text-white hover:bg-[#FF9900]/90">
                    {isLoading ? (
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                    ) : (
                        <ExternalLink className="mr-2 h-5 w-5" />
                    )}
                    Connect Amazon Account
                </Button>
            </div>
            <p className="text-sm text-muted-foreground">
                You will be redirected to Amazon to grant permission. Your credentials are never shared with KeettIA.
            </p>
          </>
        )}
        {status === 'connected' && (
            <>
                 <Alert variant="default" className="bg-green-100 dark:bg-green-900/30 border-green-500/50">
                    <CheckCircle className="h-4 w-4 text-green-700 dark:text-green-400" />
                    <AlertTitle className="text-green-900 dark:text-green-300">Account Connected</AlertTitle>
                    <AlertDescription className="text-green-800 dark:text-green-400">
                        KeettIA is securely connected to your Amazon Seller Central account.
                    </AlertDescription>
                </Alert>
                <div className="flex justify-start">
                     <Button onClick={handleDisconnect} variant="destructive" size='lg' >
                        {isLoading ? (
                            <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        ) : (
                            <ExternalLink className="mr-2 h-5 w-5" />
                        )}
                        Disconnect Account
                    </Button>
                </div>
            </>
        )}
      </CardContent>
    </Card>
  );
}
