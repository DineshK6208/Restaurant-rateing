import StarRating from "./StarRating";
import { MapPin } from "lucide-react";

export interface Restaurant {
  id: string;
  name: string;
  cuisine: string;
  location: string;
  ratings: number[];
}

interface RestaurantCardProps {
  restaurant: Restaurant;
  onRate: (id: string, rating: number) => void;
}

const RestaurantCard = ({ restaurant, onRate }: RestaurantCardProps) => {
  const avgRating =
    restaurant.ratings.length > 0
      ? restaurant.ratings.reduce((a, b) => a + b, 0) / restaurant.ratings.length
      : 0;

  return (
    <div className="rounded-lg border bg-card p-5 shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <h3 className="text-lg font-semibold text-card-foreground truncate">
            {restaurant.name}
          </h3>
          <p className="text-sm text-muted-foreground mt-0.5">{restaurant.cuisine}</p>
          <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
            <MapPin size={14} />
            <span>{restaurant.location}</span>
          </div>
        </div>
        <div className="text-right shrink-0">
          <span className="text-2xl font-bold text-primary">
            {avgRating.toFixed(1)}
          </span>
          <p className="text-xs text-muted-foreground">
            {restaurant.ratings.length} review{restaurant.ratings.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <StarRating rating={Math.round(avgRating)} />
      </div>

      <div className="mt-4 pt-3 border-t">
        <p className="text-sm text-muted-foreground mb-2">Rate this restaurant:</p>
        <StarRating
          rating={0}
          interactive
          onRate={(rating) => onRate(restaurant.id, rating)}
          size={24}
        />
      </div>
    </div>
  );
};

export default RestaurantCard;
