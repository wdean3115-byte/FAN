import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, TrendingUp, Shield, Zap, Users, DollarSign, Heart } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CreatorCard from "@/components/CreatorCard";

const featuredCreators = [
  {
    id: "1",
    name: "Sarah Chen",
    username: "sarahillustrates",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&h=300&fit=crop",
    category: "Digital Art",
    supporters: 2847,
    description: "Creating vibrant digital illustrations and teaching the art of visual storytelling.",
  },
  {
    id: "2",
    name: "Marcus Rodriguez",
    username: "marcusmusic",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=600&h=300&fit=crop",
    category: "Music",
    supporters: 5231,
    description: "Indie musician creating original songs and exclusive behind-the-scenes content.",
  },
  {
    id: "3",
    name: "Emma Williams",
    username: "emmawrites",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1455390582262-044cdead277a?w=600&h=300&fit=crop",
    category: "Writing",
    supporters: 1893,
    description: "Fantasy author sharing exclusive chapters, worldbuilding notes, and writing tips.",
  },
  {
    id: "4",
    name: "Alex Kim",
    username: "alexcodes",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&h=300&fit=crop",
    category: "Tech",
    supporters: 3412,
    description: "Building open-source tools and teaching modern web development techniques.",
  },
];

const features = [
  {
    icon: DollarSign,
    title: "Multiple Revenue Streams",
    description: "Offer subscriptions, one-time tips, and exclusive content all in one place.",
  },
  {
    icon: Users,
    title: "Build Your Community",
    description: "Connect with your biggest fans through exclusive posts, messages, and live events.",
  },
  {
    icon: TrendingUp,
    title: "Powerful Analytics",
    description: "Understand your audience with detailed insights on engagement and earnings.",
  },
  {
    icon: Shield,
    title: "Creator-First Platform",
    description: "Keep more of what you earn with our transparent, low-fee pricing model.",
  },
];

const stats = [
  { value: "$50M+", label: "Paid to creators" },
  { value: "100K+", label: "Active creators" },
  { value: "2M+", label: "Supporters" },
  { value: "150+", label: "Countries" },
];

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-32 gradient-hero overflow-hidden">
        {/* Background decoration */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-accent/10 rounded-full blur-3xl" />

        <div className="container mx-auto px-4 relative">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-6 animate-fade-in">
              <Sparkles className="w-4 h-4" />
              <span className="text-sm font-medium">Join 100K+ creators earning on their terms</span>
            </div>

            <h1 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: "0.1s" }}>
              Turn your passion into{" "}
              <span className="text-gradient">sustainable income</span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto animate-fade-in-up" style={{ animationDelay: "0.2s" }}>
              Build a community of supporters who believe in your work. Offer subscriptions, 
              receive tips, and share exclusive content with the people who matter most.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up" style={{ animationDelay: "0.3s" }}>
              <Button size="lg" asChild className="gradient-primary shadow-glow text-lg h-14 px-8 hover:opacity-90 transition-opacity">
                <Link to="/signup">
                  Start Your Page Free
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild className="text-lg h-14 px-8">
                <Link to="/explore">Explore Creators</Link>
              </Button>
            </div>

            <p className="text-sm text-muted-foreground mt-4 animate-fade-in" style={{ animationDelay: "0.4s" }}>
              No credit card required • Set up in under 5 minutes
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 border-b border-border">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div 
                key={index} 
                className="text-center animate-fade-in-up"
                style={{ animationDelay: `${0.1 * index}s` }}
              >
                <p className="font-display text-3xl md:text-4xl font-bold text-gradient mb-1">
                  {stat.value}
                </p>
                <p className="text-muted-foreground">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Creators */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Discover amazing creators
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              From artists and musicians to writers and developers, find creators 
              whose work inspires you and support their journey.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
            {featuredCreators.map((creator) => (
              <CreatorCard key={creator.id} {...creator} />
            ))}
          </div>

          <div className="text-center">
            <Button variant="outline" size="lg" asChild>
              <Link to="/explore">
                View All Creators
                <ArrowRight className="ml-2 w-4 h-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">
              Everything you need to thrive
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Powerful tools designed to help creators focus on what they do best—creating.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-card border border-border rounded-2xl p-6 hover:border-primary/30 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <feature.icon className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold text-lg mb-2">{feature.title}</h3>
                <p className="text-muted-foreground text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 md:py-28">
        <div className="container mx-auto px-4">
          <div className="relative rounded-3xl gradient-primary p-8 md:p-16 overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-2xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full blur-xl" />

            <div className="relative text-center max-w-2xl mx-auto">
              <div className="inline-flex items-center gap-2 bg-white/20 text-white px-4 py-2 rounded-full mb-6">
                <Zap className="w-4 h-4" />
                <span className="text-sm font-medium">Start earning today</span>
              </div>

              <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                Ready to build your community?
              </h2>
              <p className="text-white/80 text-lg mb-8">
                Join thousands of creators who are turning their passion into a sustainable 
                career. It's free to get started.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button
                  size="lg"
                  asChild
                  className="bg-white text-primary hover:bg-white/90 text-lg h-14 px-8"
                >
                  <Link to="/signup">
                    Create Your Page
                    <ArrowRight className="ml-2 w-5 h-5" />
                  </Link>
                </Button>
                <Button
                  size="lg"
                  variant="ghost"
                  asChild
                  className="text-white border-white/30 hover:bg-white/10 text-lg h-14 px-8"
                >
                  <Link to="/how-it-works">Learn More</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 md:py-28 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto text-center">
            <Heart className="w-12 h-12 text-primary mx-auto mb-8 animate-pulse-glow rounded-full" />
            <blockquote className="font-display text-2xl md:text-3xl font-medium mb-8 leading-relaxed">
              "CreatorHub changed my life. I went from struggling to make ends meet to earning 
              a full-time income doing what I love. The community support is incredible."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <img
                src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop"
                alt="Sarah Chen"
                className="w-14 h-14 rounded-full object-cover"
              />
              <div className="text-left">
                <p className="font-semibold">Sarah Chen</p>
                <p className="text-muted-foreground text-sm">Digital Artist • 2.8K supporters</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
