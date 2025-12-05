
'use client';

import { Rss, Users, MessageSquare } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

// Mock data for demonstration
const mockFeedItems = [
  {
    id: '1',
    author: 'Alex R.',
    avatar: '/avatars/01.png',
    tag: 'Eco-Friendly',
    content: "Just launched my first eco-friendly product using KeettIA's niche analysis. The 'compostable cutlery' suggestion was a winner!",
    likes: 15,
    comments: 4,
  },
  {
    id: '2',
    author: 'Jessica M.',
    avatar: '/avatars/02.png',
    tag: 'Pet Supplies',
    content: "Has anyone found a reliable supplier for organic pet treats? The compliance audit for 'US' market was surprisingly strict on ingredients.",
    likes: 8,
    comments: 12,
  },
];

const mockNicheGroups = [
    { name: 'Smart Home Gadgets', members: 128 },
    { name: 'Baby Safety Products', members: 76 },
    { name: 'Sustainable Fashion', members: 204 },
];


export default function CommunityPage() {
  return (
    <div className="container mx-auto max-w-7xl p-4 sm:p-6 lg:p-8">
      <div className="space-y-4 mb-8">
        <h1 className="text-4xl font-bold tracking-tight font-headline text-foreground flex items-center gap-3">
          <Rss className="h-8 w-8" />
          Community Hub
        </h1>
        <p className="text-lg text-muted-foreground">
          Connect with other sellers, discuss niches, and get AI-powered advice.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Feed Section */}
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>What's on your mind?</CardTitle>
                </CardHeader>
                <CardContent className="flex items-center gap-4">
                   <textarea
                        className="w-full p-2 border rounded-md bg-input"
                        placeholder="Share an update or ask a question..."
                        rows={2}
                    />
                    <Button className="bg-accent hover:bg-accent/90">Post</Button>
                </CardContent>
            </Card>

            <h2 className="text-2xl font-headline font-semibold pt-4">Recent Activity</h2>
             {mockFeedItems.map(item => (
                <Card key={item.id} className="shadow-sm">
                    <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                             <div className="flex-shrink-0">
                                {/* Placeholder for avatar */}
                                <div className="h-10 w-10 rounded-full bg-secondary flex items-center justify-center font-bold text-primary">{item.author.charAt(0)}</div>
                            </div>
                            <div className="flex-grow">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold">{item.author}</p>
                                    <span className="text-xs text-muted-foreground">2h ago</span>
                                </div>
                                <p className="mt-2 text-foreground/90">{item.content}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 text-muted-foreground">
                            <span className="text-sm font-medium bg-secondary px-2 py-1 rounded-md">{item.tag}</span>
                            <div className="flex items-center gap-6">
                                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                    <MessageSquare className="h-4 w-4" /> {item.likes}
                                </button>
                                <button className="flex items-center gap-2 hover:text-primary transition-colors">
                                    <MessageSquare className="h-4 w-4" /> {item.comments}
                                </button>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

        {/* Side Panel Section */}
        <div className="space-y-6">
            <Card className="bg-primary/10 border-primary/20">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Users className="text-primary"/>
                        Niche Groups
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {mockNicheGroups.map(group => (
                        <div key={group.name} className="flex items-center justify-between p-3 rounded-md bg-background/50 hover:bg-secondary transition-colors">
                            <div>
                                <p className="font-semibold">{group.name}</p>
                                <p className="text-sm text-muted-foreground">{group.members} members</p>
                            </div>
                            <Button variant="outline" size="sm">Join</Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card className="bg-accent/10 border-accent/20">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        AI Advisor
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    <p className="text-sm text-muted-foreground">Ask our specialized AI for advice on product sourcing, marketing, or compliance.</p>
                     <textarea
                        className="w-full p-2 border rounded-md bg-input"
                        placeholder="e.g., 'What are the top 3 marketing channels for pet supplies?'"
                        rows={3}
                    />
                    <Button className="w-full">Ask AI</Button>
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
