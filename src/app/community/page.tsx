
'use client';

import { Rss, Users, MessageSquare, Heart, Loader2 } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useToast } from '@/hooks/use-toast';
import { callAIAdvisor } from '../actions';
import { useAuth } from '@/hooks/use-auth';
import { Textarea } from '@/components/ui/textarea';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';

// Mock data for demonstration
const initialFeedItems = [
  {
    id: '1',
    author: 'Alex R.',
    avatarFallback: 'AR',
    tag: 'Eco-Friendly',
    content: "Just launched my first eco-friendly product using KeettIA's niche analysis. The 'compostable cutlery' suggestion was a winner!",
    likes: 15,
    comments: 4,
    timestamp: '2h ago',
  },
  {
    id: '2',
    author: 'Jessica M.',
    avatarFallback: 'JM',
    tag: 'Pet Supplies',
    content: "Has anyone found a reliable supplier for organic pet treats? The compliance audit for 'US' market was surprisingly strict on ingredients.",
    likes: 8,
    comments: 12,
    timestamp: '5h ago',
  },
    {
    id: '3',
    author: 'David L.',
    avatarFallback: 'DL',
    tag: 'Smart Home Gadgets',
    content: "Thinking about sourcing some smart home security cameras. Has anyone navigated the FCC certification for this type of product recently?",
    likes: 22,
    comments: 7,
    timestamp: '1d ago',
  },
];

const mockNicheGroups = [
    { name: 'Smart Home Gadgets', members: 128 },
    { name: 'Baby Safety Products', members: 76 },
    { name: 'Sustainable Fashion', members: 204 },
];


export default function CommunityPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [aiQuery, setAiQuery] = useState('');
  const [isAskingAI, setIsAskingAI] = useState(false);
  const [aiResponse, setAiResponse] = useState('');
  const [feedItems, setFeedItems] = useState(initialFeedItems);

  // State to track liked posts
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  
  const handleAskAI = async () => {
    if (!user) {
      toast({ title: "Please log in", description: "You need to be logged in to use the AI Advisor.", variant: 'destructive'});
      return;
    }
    if (!aiQuery.trim()) {
      toast({ title: "Query is empty", description: "Please enter a question for the AI Advisor.", variant: 'destructive'});
      return;
    }
    setIsAskingAI(true);
    setAiResponse('');
    const result = await callAIAdvisor(user.uid, aiQuery);
    setIsAskingAI(false);
    if (result.error) {
       toast({ title: "AI Advisor Error", description: result.error, variant: 'destructive'});
    } else {
      setAiResponse(result.reply || 'No reply received.');
       toast({ title: "AI Advisor has responded!"});
    }
  };

  const handleLike = (postId: string) => {
    const isLiked = likedPosts[postId];
    
    // Update local state for immediate UI feedback
    setLikedPosts(prev => ({ ...prev, [postId]: !isLiked }));

    setFeedItems(prevItems => prevItems.map(item => {
        if (item.id === postId) {
            return { ...item, likes: isLiked ? item.likes - 1 : item.likes + 1 };
        }
        return item;
    }));

    // Here you would typically call a server action
    // e.g., likePost(postId, user.uid);
    // For now, it's just a local state change.
  };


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
            <Card className='shadow-lg rounded-xl'>
                <CardHeader>
                    <CardTitle className='font-headline text-2xl'>What's on your mind?</CardTitle>
                </CardHeader>
                <CardContent className="flex flex-col sm:flex-row items-center gap-4">
                   <Textarea
                        className="w-full p-2 border rounded-md bg-input"
                        placeholder="Share an update or ask a question..."
                        rows={2}
                    />
                    <Button className="bg-accent hover:bg-accent/90 w-full sm:w-auto">Post</Button>
                </CardContent>
            </Card>

            <h2 className="text-2xl font-headline font-semibold pt-4">Recent Activity</h2>
             {feedItems.map(item => (
                <Card key={item.id} className="shadow-sm rounded-xl">
                    <CardContent className="p-6">
                        <div className="flex items-start gap-4">
                             <Avatar>
                                <AvatarFallback>{item.avatarFallback}</AvatarFallback>
                             </Avatar>
                            <div className="flex-grow">
                                <div className="flex items-center justify-between">
                                    <p className="font-semibold">{item.author}</p>
                                    <span className="text-xs text-muted-foreground">{item.timestamp}</span>
                                </div>
                                <p className="mt-2 text-foreground/90">{item.content}</p>
                            </div>
                        </div>
                        <div className="flex items-center justify-between mt-4 text-muted-foreground">
                            <span className="text-sm font-medium bg-secondary px-2 py-1 rounded-md">{item.tag}</span>
                            <div className="flex items-center gap-6">
                                <button 
                                  className="flex items-center gap-2 hover:text-pink-500 transition-colors"
                                  onClick={() => handleLike(item.id)}
                                >
                                    <Heart className={`h-4 w-4 transition-all ${likedPosts[item.id] ? 'fill-pink-500 text-pink-500' : ''}`} /> 
                                    {item.likes}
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
            <Card className="bg-primary/10 border-primary/20 shadow-lg rounded-xl">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        <Users className="text-primary"/>
                        Niche Groups
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                    {mockNicheGroups.map(group => (
                        <div key={group.name} className="flex items-center justify-between p-3 rounded-md bg-background/50 hover:bg-secondary transition-colors cursor-pointer">
                            <div>
                                <p className="font-semibold">{group.name}</p>
                                <p className="text-sm text-muted-foreground">{group.members} members</p>
                            </div>
                            <Button variant="outline" size="sm">Join</Button>
                        </div>
                    ))}
                </CardContent>
            </Card>
             <Card className="bg-accent/10 border-accent/20 shadow-lg rounded-xl">
                <CardHeader>
                    <CardTitle className="font-headline flex items-center gap-2">
                        AI Advisor
                    </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">Ask our specialized AI for advice on product sourcing, marketing, or compliance.</p>
                     <Textarea
                        className="w-full p-2 border rounded-md bg-input"
                        placeholder="e.g., 'What are the top 3 marketing channels for pet supplies?'"
                        rows={3}
                        value={aiQuery}
                        onChange={(e) => setAiQuery(e.target.value)}
                        disabled={isAskingAI}
                    />
                    <Button className="w-full" onClick={handleAskAI} disabled={isAskingAI}>
                        {isAskingAI ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                        Ask AI
                    </Button>
                    {aiResponse && (
                      <Alert className="mt-4 animate-fade-in">
                          <AlertTitle className="font-headline">AI Advisor's Response</AlertTitle>
                          <AlertDescription>{aiResponse}</AlertDescription>
                      </Alert>
                    )}
                </CardContent>
            </Card>
        </div>

      </div>
    </div>
  );
}
