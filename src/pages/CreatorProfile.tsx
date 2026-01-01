import { useParams, Link } from "react-router-dom";
import { useState } from "react";
import { 
  Heart, 
  Share2, 
  Twitter, 
  Instagram, 
  Youtube, 
  Globe, 
  Lock, 
  Image as ImageIcon,
  MessageSquare,
  Calendar
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TierCard from "@/components/TierCard";

// Mock creator data
const creatorData = {
  id: "1",
  name: "Sarah Chen",
  username: "sarahillustrates",
  avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop",
  coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&h=600&fit=crop",
  category: "Digital Art",
  supporters: 2847,
  bio: "Hey! I'm Sarah, a digital artist specializing in vibrant illustrations and character design. I've been creating art professionally for 8 years and love teaching others how to bring their ideas to life. Join my community for exclusive artwork, tutorials, and behind-the-scenes content!",
  location: "San Francisco, CA",
  joinedDate: "March 2023",
  socialLinks: {
    twitter: "https://twitter.com",
    instagram: "https://instagram.com",
    youtube: "https://youtube.com",
    website: "https://sarahchen.art",
  },
  tiers: [
    {
      id: "1",
      name: "Supporter",
      price: 3,
      description: "Show your support and get access to the community",
      benefits: [
        "Access to supporter-only posts",
        "Behind-the-scenes content",
        "Early announcements",
        "Supporter badge on profile",
      ],
    },
    {
      id: "2",
      name: "Art Lover",
      price: 10,
      description: "For those who want to dive deeper",
      benefits: [
        "Everything in Supporter tier",
        "HD artwork downloads",
        "Monthly wallpaper packs",
        "Process videos & timelapses",
        "Discord community access",
      ],
      popular: true,
    },
    {
      id: "3",
      name: "Patron",
      price: 25,
      description: "The ultimate supporter experience",
      benefits: [
        "Everything in Art Lover tier",
        "Monthly 1-on-1 art feedback",
        "Name in video credits",
        "Exclusive tutorials & courses",
        "Early access to prints & merch",
        "Quarterly art raffle entry",
      ],
    },
  ],
  posts: [
    {
      id: "1",
      title: "New Character Design: Forest Spirit",
      preview: "Just finished this piece I've been working on for weeks...",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=400&fit=crop",
      date: "2 days ago",
      likes: 234,
      comments: 45,
      tier: "Art Lover",
    },
    {
      id: "2",
      title: "January Wallpaper Pack",
      preview: "This month's exclusive wallpaper collection featuring...",
      image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=600&h=400&fit=crop",
      date: "5 days ago",
      likes: 567,
      comments: 89,
      tier: "Supporter",
    },
    {
      id: "3",
      title: "How I Create My Color Palettes",
      preview: "A tutorial on my color selection process...",
      image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=600&h=400&fit=crop",
      date: "1 week ago",
      likes: 892,
      comments: 156,
      tier: "Public",
    },
  ],
};

const CreatorProfile = () => {
  const { id } = useParams();
  const [tipAmount, setTipAmount] = useState<number | null>(null);

  const tipOptions = [5, 10, 25, 50];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Cover Image */}
      <div className="relative h-64 md:h-80 lg:h-96 mt-16">
        <img
          src={creatorData.coverImage}
          alt={`${creatorData.name}'s cover`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent" />
      </div>

      {/* Profile Header */}
      <div className="container mx-auto px-4 relative">
        <div className="flex flex-col lg:flex-row gap-8 -mt-20 relative z-10">
          {/* Left Column - Avatar and Info */}
          <div className="lg:w-1/3">
            <div className="bg-card border border-border rounded-2xl p-6 sticky top-24">
              {/* Avatar */}
              <div className="flex flex-col items-center text-center mb-6">
                <img
                  src={creatorData.avatar}
                  alt={creatorData.name}
                  className="w-28 h-28 rounded-2xl object-cover border-4 border-background shadow-lg mb-4"
                />
                <h1 className="font-display text-2xl font-bold">{creatorData.name}</h1>
                <p className="text-muted-foreground">@{creatorData.username}</p>
                <Badge className="mt-2 bg-primary/10 text-primary border-0">
                  {creatorData.category}
                </Badge>
              </div>

              {/* Stats */}
              <div className="flex justify-center gap-6 mb-6 pb-6 border-b border-border">
                <div className="text-center">
                  <p className="font-display text-2xl font-bold">{creatorData.supporters.toLocaleString()}</p>
                  <p className="text-muted-foreground text-sm">Supporters</p>
                </div>
                <div className="text-center">
                  <p className="font-display text-2xl font-bold">{creatorData.posts.length}</p>
                  <p className="text-muted-foreground text-sm">Posts</p>
                </div>
              </div>

              {/* Bio */}
              <p className="text-sm text-muted-foreground mb-6">{creatorData.bio}</p>

              {/* Social Links */}
              <div className="flex justify-center gap-3 mb-6">
                <a
                  href={creatorData.socialLinks.twitter}
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Twitter className="w-5 h-5" />
                </a>
                <a
                  href={creatorData.socialLinks.instagram}
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a
                  href={creatorData.socialLinks.youtube}
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Youtube className="w-5 h-5" />
                </a>
                <a
                  href={creatorData.socialLinks.website}
                  className="p-2 rounded-lg bg-secondary hover:bg-secondary/80 transition-colors"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Globe className="w-5 h-5" />
                </a>
              </div>

              {/* Tip Section */}
              <div className="border-t border-border pt-6">
                <h3 className="font-semibold mb-3 text-center">Send a one-time tip</h3>
                <div className="grid grid-cols-4 gap-2 mb-3">
                  {tipOptions.map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setTipAmount(amount)}
                      className={`py-2 rounded-lg text-sm font-medium transition-all ${
                        tipAmount === amount
                          ? "gradient-primary text-primary-foreground"
                          : "bg-secondary hover:bg-secondary/80"
                      }`}
                    >
                      ${amount}
                    </button>
                  ))}
                </div>
                <Button className="w-full gradient-primary" disabled={!tipAmount}>
                  <Heart className="w-4 h-4 mr-2" />
                  Send ${tipAmount || 0} Tip
                </Button>
              </div>

              {/* Share */}
              <Button variant="outline" className="w-full mt-4 gap-2">
                <Share2 className="w-4 h-4" />
                Share Profile
              </Button>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="lg:w-2/3">
            <Tabs defaultValue="tiers" className="w-full">
              <TabsList className="w-full justify-start bg-transparent border-b border-border rounded-none h-auto p-0 mb-8">
                <TabsTrigger 
                  value="tiers"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  Membership Tiers
                </TabsTrigger>
                <TabsTrigger 
                  value="posts"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  Posts
                </TabsTrigger>
                <TabsTrigger 
                  value="about"
                  className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-6 py-4"
                >
                  About
                </TabsTrigger>
              </TabsList>

              <TabsContent value="tiers" className="mt-0">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {creatorData.tiers.map((tier) => (
                    <TierCard
                      key={tier.id}
                      name={tier.name}
                      price={tier.price}
                      description={tier.description}
                      benefits={tier.benefits}
                      popular={tier.popular}
                    />
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="posts" className="mt-0">
                <div className="space-y-6">
                  {creatorData.posts.map((post) => (
                    <div
                      key={post.id}
                      className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/30 transition-colors"
                    >
                      <div className="relative">
                        <img
                          src={post.image}
                          alt={post.title}
                          className="w-full h-64 object-cover"
                        />
                        {post.tier !== "Public" && (
                          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm flex items-center justify-center">
                            <div className="text-center">
                              <Lock className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                              <p className="font-medium">Unlock with {post.tier} tier</p>
                            </div>
                          </div>
                        )}
                        <Badge className="absolute top-4 left-4 bg-card/90 border-0">
                          {post.tier}
                        </Badge>
                      </div>
                      <div className="p-6">
                        <h3 className="font-display font-semibold text-lg mb-2">{post.title}</h3>
                        <p className="text-muted-foreground text-sm mb-4">{post.preview}</p>
                        <div className="flex items-center justify-between text-sm text-muted-foreground">
                          <span>{post.date}</span>
                          <div className="flex items-center gap-4">
                            <span className="flex items-center gap-1">
                              <Heart className="w-4 h-4" /> {post.likes}
                            </span>
                            <span className="flex items-center gap-1">
                              <MessageSquare className="w-4 h-4" /> {post.comments}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="about" className="mt-0">
                <div className="bg-card border border-border rounded-2xl p-8">
                  <h2 className="font-display text-xl font-semibold mb-4">About {creatorData.name}</h2>
                  <p className="text-muted-foreground mb-6">{creatorData.bio}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="flex items-center gap-3">
                      <Globe className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Location</p>
                        <p className="font-medium">{creatorData.location}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <Calendar className="w-5 h-5 text-primary" />
                      <div>
                        <p className="text-sm text-muted-foreground">Joined</p>
                        <p className="font-medium">{creatorData.joinedDate}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <div className="py-20">
        <Footer />
      </div>
    </div>
  );
};

export default CreatorProfile;
