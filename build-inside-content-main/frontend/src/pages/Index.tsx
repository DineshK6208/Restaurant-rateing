import { useState, useEffect } from "react";
import { UtensilsCrossed, FileText, KeyRound, LogOut } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import RestaurantCard, { Restaurant } from "@/components/RestaurantCard";
import AddRestaurantForm from "@/components/AddRestaurantForm";
import {
  getRestaurants,
  rateRestaurant,
  createRestaurant,
} from "@/lib/restaurantApi";
import { useAuth } from "@/contexts/AuthContext";

const Index = () => {
  const [restaurants, setRestaurants] = useState<Restaurant[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  const fetchRestaurants = async () => {
    try {
      setError(null);
      const data = await getRestaurants();
      setRestaurants(data);
    } catch (err: any) {
      setError(err.message || "Failed to load restaurants");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRestaurants();
  }, []);

  const handleRate = async (id: string, rating: number) => {
    try {
      const updated = await rateRestaurant(id, rating);
      setRestaurants((prev) =>
        prev.map((r) => (r.id === id ? updated : r))
      );
    } catch (err: any) {
      console.error("Rating failed:", err.message);
    }
  };

  const handleAdd = async (name: string, cuisine: string, location: string) => {
    try {
      const newRestaurant = await createRestaurant({ name, cuisine, location });
      setRestaurants((prev) => [...prev, newRestaurant]);
    } catch (err: any) {
      console.error("Add failed:", err.message);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto max-w-4xl px-4 py-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary p-2">
              <UtensilsCrossed size={24} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-card-foreground">
                Restaurant Rater
              </h1>
              <p className="text-sm text-muted-foreground">
                Welcome, <span className="font-medium">{user?.username}</span>
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to="/api-keys"
              className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground hover:opacity-80 transition-opacity"
            >
              <KeyRound size={16} /> API Keys
            </Link>
            <Link
              to="/docs"
              className="inline-flex items-center gap-1.5 rounded-md bg-secondary px-3 py-2 text-sm font-medium text-secondary-foreground hover:opacity-80 transition-opacity"
            >
              <FileText size={16} /> API Docs
            </Link>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-md bg-destructive/10 px-3 py-2 text-sm font-medium text-destructive hover:bg-destructive/20 transition-colors"
            >
              <LogOut size={16} /> Logout
            </button>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-4 py-8">
        {loading && (
          <p className="text-center text-muted-foreground py-12">Loading restaurants...</p>
        )}

        {error && (
          <div className="rounded-lg border border-destructive/50 bg-destructive/10 p-4 text-center mb-6">
            <p className="text-sm text-destructive font-medium">{error}</p>
            <p className="text-xs text-muted-foreground mt-1">
              Make sure the backend server is running and you have an active API key.
            </p>
          </div>
        )}

        {!loading && (
          <div className="grid gap-4 sm:grid-cols-2">
            {restaurants.map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
                onRate={handleRate}
              />
            ))}
            <AddRestaurantForm onAdd={handleAdd} />
          </div>
        )}
      </main>
    </div>
  );
};

export default Index;
