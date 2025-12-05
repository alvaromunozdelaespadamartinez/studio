
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { CheckCircle, Zap, ShieldCheck, BarChart } from 'lucide-react';
import Link from 'next/link';

const features = [
  {
    icon: <Zap className="h-10 w-10 text-accent" />,
    title: 'Niche Identification',
    description: 'Leverage AI to analyze market trends and uncover low-risk, high-demand product niches on Amazon.',
  },
  {
    icon: <ShieldCheck className="h-10 w-10 text-accent" />,
    title: 'Compliance Analysis',
    description: 'Automatically audit regulatory requirements, certifications, and import restrictions for your chosen product.',
  },
  {
    icon: <BarChart className="h-10 w-10 text-accent" />,
    title: 'Step-by-Step Workflow',
    description: 'Follow a guided workflow from niche selection to launch, ensuring no critical step is missed.',
  },
];

const testimonials = [
  {
    quote: "This tool transformed my FBA process. The AI-driven niche analysis is a game-changer.",
    name: "Alex R.",
    title: "FBA Seller",
  },
  {
    quote: "The compliance audit saved me thousands in potential fines. I can't imagine launching without it.",
    name: "Jessica M.",
    title: "E-commerce Entrepreneur",
  },
   {
    quote: "From idea to launch plan in a fraction of the time. KeettIA streamlined everything.",
    name: "David L.",
    title: "New Amazon Seller",
  },
];


export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="bg-secondary/40 py-20 md:py-32">
          <div className="container mx-auto max-w-7xl text-center px-4">
            <h1 className="text-4xl md:text-6xl font-bold font-headline tracking-tight text-foreground">
              Automate Your FBA Journey, From Idea to Launch.
            </h1>
            <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto text-muted-foreground">
              The FBIA Workflow Tool uses AI to guide you through niche selection, compliance, and sourcing, turning your Amazon FBA concept into a reality, faster.
            </p>
            <div className="mt-10 flex justify-center gap-4">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
                <Link href="/dashboard">Get Started for Free</Link>
              </Button>
            </div>
          </div>
        </section>

        {/* Feature Showcase */}
        <section id="features" className="py-20 md:py-28">
          <div className="container mx-auto max-w-7xl px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold font-headline">A Smarter Way to Launch on Amazon</h2>
              <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
                Our AI-powered workflow simplifies the most complex parts of starting an FBA business.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {features.map((feature) => (
                <Card key={feature.title} className="text-center bg-card/50 border-border/50 rounded-xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1.5">
                  <CardHeader>
                    <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                      {feature.icon}
                    </div>
                    <CardTitle className="font-headline text-xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Social Proof Section */}
        <section id="testimonials" className="bg-secondary/40 py-20 md:py-28">
            <div className="container mx-auto max-w-7xl px-4">
                 <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold font-headline">Trusted by Sellers Like You</h2>
                    <p className="mt-4 text-lg text-muted-foreground">'Trusted by 100+ Sellers'</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial) => (
                        <Card key={testimonial.name} className="bg-card rounded-xl shadow-lg">
                            <CardContent className="p-6">
                                <p className="text-foreground/90 italic">"{testimonial.quote}"</p>
                                <div className="mt-4 text-right">
                                    <p className="font-semibold">{testimonial.name}</p>
                                    <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>


        {/* Final Call-to-Action */}
        <section className="py-20 md:py-28">
          <div className="container mx-auto max-w-7xl text-center px-4">
            <h2 className="text-3xl md:text-4xl font-bold font-headline text-foreground">
              Ready to Build Your FBA Empire?
            </h2>
            <p className="mt-4 text-lg max-w-2xl mx-auto text-muted-foreground">
              Stop guessing and start building. Get instant access to AI-powered insights and a clear path to launch.
            </p>
            <div className="mt-8">
              <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-accent-foreground text-lg px-8 py-6">
                <Link href="/dashboard">Start Your First Project</Link>
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
