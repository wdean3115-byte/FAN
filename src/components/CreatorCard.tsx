import { Link } from "react-router-dom";
import { Users, Heart } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface CreatorCardProps {
  id: string;
  name: string;
  username: string;
  avatar: string;
  coverImage: string;
  category: string;
  supporters: number;
  description: string;
}

const CreatorCard = ({
  id,
  name,
  username,
  avatar,
  coverImage,
  category,
  supporters,
  description,
}: CreatorCardProps) => {
  return (
    <Link 
      to={`/creator/${id}`}
      className="group block bg-card rounded-2xl overflow-hidden border border-border hover:border-primary/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
    >
      {/* Cover Image */}
      <div className="relative h-32 overflow-hidden">
        <img
          src={coverImage}
          alt={`${name}'s cover`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
        <Badge className="absolute top-3 right-3 bg-card/90 text-foreground border-0">
          {category}
        </Badge>
      </div>

      {/* Content */}
      <div className="p-5 pt-0 relative">
        {/* Avatar */}
        <div className="relative -mt-10 mb-3">
          <img
            src={avatar}
            alt={name}
            className="w-20 h-20 rounded-2xl object-cover border-4 border-card shadow-md"
          />
        </div>

        {/* Info */}
        <h3 className="font-display font-bold text-lg group-hover:text-primary transition-colors">
          {name}
        </h3>
        <p className="text-muted-foreground text-sm mb-3">@{username}</p>
        <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
          {description}
        </p>

        {/* Stats */}
        <div className="flex items-center gap-4 pt-4 border-t border-border">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Users className="w-4 h-4" />
            <span>{supporters.toLocaleString()} supporters</span>
          </div>
          <div className="flex items-center gap-1.5 text-sm text-primary">
            <Heart className="w-4 h-4 fill-primary" />
            <span>Support</span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CreatorCard;
