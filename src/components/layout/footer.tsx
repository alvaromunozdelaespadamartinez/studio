import { Card, CardContent } from '@/components/ui/card';

export function Footer() {
  return (
    <footer className="w-full border-t border-border/40">
      <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
        <div className="flex flex-col items-center justify-center gap-4">
          <Card className="w-full max-w-4xl text-center shadow-inner bg-secondary/50">
            <CardContent className="p-4">
              <h3 className="font-headline text-sm font-semibold">Disclaimer</h3>
              <p className="text-xs text-muted-foreground">
                This service is an analytical tool and does not constitute personal financial, legal, or investment advice. The AI-generated data is for informational purposes only. Users are responsible for their own investment decisions. KeettIA is not liable for any outcomes.
              </p>
            </CardContent>
          </Card>
          <p className="text-center text-xs text-muted-foreground">
            &copy; {new Date().getFullYear()} KeettIA. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
