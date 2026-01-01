import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, Filter, ChevronDown } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CreatorCard from "@/components/CreatorCard";

const categories = [
  "All",
  "Digital Art",
  "Music",
  "Writing",
  "Video",
  "Gaming",
  "Podcasts",
  "Tech",
  "Education",
  "Photography",
];

const allCreators = [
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
  {
    id: "5",
    name: "Luna Nakamura",
    username: "lunagaming",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=300&fit=crop",
    category: "Gaming",
    supporters: 8745,
    description: "Pro gamer and streamer sharing exclusive gameplay, tutorials, and community events.",
  },
  {
    id: "6",
    name: "David Park",
    username: "davidphotography",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=600&h=300&fit=crop",
    category: "Photography",
    supporters: 4521,
    description: "Travel photographer capturing moments around the world. Presets and tutorials for members.",
  },
  {
    id: "7",
    name: "Maya Johnson",
    username: "mayatalks",
    avatar: "https://images.unsplash.com/photo-1489424731084-a5d8b219a5bb?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?w=600&h=300&fit=crop",
    category: "Podcasts",
    supporters: 6234,
    description: "Host of 'Deep Conversations' podcast. Exclusive episodes and Q&A sessions for supporters.",
  },
  {
    id: "8",
    name: "Ryan Foster",
    username: "ryanteaches",
    avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=200&h=200&fit=crop",
    coverImage: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=600&h=300&fit=crop",
    category: "Education",
    supporters: 9876,
    description: "Making complex topics simple. Courses on science, history, and critical thinking.",
  },
];

const Explore = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredCreators = allCreators.filter((creator) => {
    const matchesSearch =
      creator.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      creator.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "All" || creator.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      {/* Hero */}
      <section className="pt-32 pb-12 gradient-hero">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <h1 className="font-display text-4xl md:text-5xl font-bold mb-4">
              Discover creators you'll love
            </h1>
            <p className="text-muted-foreground text-lg">
              Find and support creators who inspire you. Browse by category or search for your favorites.
            </p>
          </div>

          {/* Search */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search creators by name, username, or topic..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-14 rounded-2xl bg-card border-border text-base"
            />
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-6 border-b border-border sticky top-16 bg-background/95 backdrop-blur-sm z-40">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all ${
                  selectedCategory === category
                    ? "gradient-primary text-primary-foreground"
                    : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Creators Grid */}
      <section className="py-12">
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between mb-8">
            <p className="text-muted-foreground">
              Showing <span className="text-foreground font-medium">{filteredCreators.length}</span> creators
            </p>
            <Button variant="outline" size="sm" className="gap-2">
              <Filter className="w-4 h-4" />
              Sort by
              <ChevronDown className="w-4 h-4" />
            </Button>
          </div>

          {filteredCreators.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCreators.map((creator) => (
                <CreatorCard key={creator.id} {...creator} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-muted-foreground text-lg mb-4">
                No creators found matching your search.
              </p>
              <Button variant="outline" onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}>
                Clear filters
              </Button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Explore;
