import { Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TierCardProps {
  name: string;
  price: number;
  description: string;
  benefits: string[];
  popular?: boolean;
  onSelect?: () => void;
}

const TierCard = ({
  name,
  price,
  description,
  benefits,
  popular = false,
  onSelect,
}: TierCardProps) => {
  return (
    <div
      className={cn(
        "relative rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1",
        popular
          ? "border-primary bg-gradient-to-b from-primary/5 to-transparent shadow-lg shadow-primary/10"
          : "border-border bg-card hover:border-primary/30 hover:shadow-md"
      )}
    >
      {popular && (
        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
          <div className="flex items-center gap-1 gradient-primary text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
            <Star className="w-3 h-3 fill-current" />
            Most Popular
          </div>
        </div>
      )}

      <div className="mb-4">
        <h3 className="font-display font-bold text-xl mb-1">{name}</h3>
        <p className="text-muted-foreground text-sm">{description}</p>
      </div>

      <div className="mb-6">
        <span className="font-display text-4xl font-bold">${price}</span>
        <span className="text-muted-foreground">/month</span>
      </div>

      <ul className="space-y-3 mb-6">
        {benefits.map((benefit, index) => (
          <li key={index} className="flex items-start gap-2">
            <Check className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <span className="text-sm">{benefit}</span>
          </li>
        ))}
      </ul>

      <Button
        onClick={onSelect}
        className={cn(
          "w-full",
          popular
            ? "gradient-primary text-primary-foreground hover:opacity-90"
            : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
        )}
      >
        {popular ? "Join Now" : "Select Tier"}
      </Button>
    </div>
  );
};

export default TierCard;
