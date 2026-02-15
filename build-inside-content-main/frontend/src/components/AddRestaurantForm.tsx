import { useState } from "react";
import { Plus } from "lucide-react";

interface AddRestaurantFormProps {
  onAdd: (name: string, cuisine: string, location: string) => void;
}

const AddRestaurantForm = ({ onAdd }: AddRestaurantFormProps) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [cuisine, setCuisine] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !cuisine.trim() || !location.trim()) return;
    onAdd(name.trim(), cuisine.trim(), location.trim());
    setName("");
    setCuisine("");
    setLocation("");
    setOpen(false);
  };

  if (!open) {
    return (
      <button
        onClick={() => setOpen(true)}
        className="w-full rounded-lg border-2 border-dashed border-border p-6 flex items-center justify-center gap-2 text-muted-foreground hover:border-primary hover:text-primary transition-colors"
      >
        <Plus size={20} />
        <span className="font-medium">Add Restaurant</span>
      </button>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-lg border bg-card p-5 shadow-sm space-y-3"
    >
      <h3 className="font-semibold text-card-foreground">Add New Restaurant</h3>
      <input
        type="text"
        placeholder="Restaurant name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="text"
        placeholder="Cuisine type"
        value={cuisine}
        onChange={(e) => setCuisine(e.target.value)}
        className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <input
        type="text"
        placeholder="Location"
        value={location}
        onChange={(e) => setLocation(e.target.value)}
        className="w-full rounded-md border bg-background px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-ring"
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
        >
          Add
        </button>
        <button
          type="button"
          onClick={() => setOpen(false)}
          className="rounded-md bg-secondary px-4 py-2 text-sm font-medium text-secondary-foreground hover:opacity-90 transition-opacity"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default AddRestaurantForm;
