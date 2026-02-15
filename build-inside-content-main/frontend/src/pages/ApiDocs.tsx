import { FileText, ArrowLeft, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";

const endpoints = [
  {
    method: "GET",
    path: "/api/restaurants",
    description: "Fetch all restaurants with their ratings.",
    response: `[
  {
    "id": "1",
    "name": "Spice Garden",
    "cuisine": "Indian",
    "location": "Downtown",
    "ratings": [4, 5, 4, 3],
    "averageRating": 4.0
  }
]`,
  },
  {
    method: "GET",
    path: "/api/restaurants/:id",
    description: "Fetch a single restaurant by its ID.",
    response: `{
  "id": "1",
  "name": "Spice Garden",
  "cuisine": "Indian",
  "location": "Downtown",
  "ratings": [4, 5, 4, 3],
  "averageRating": 4.0
}`,
  },
  {
    method: "POST",
    path: "/api/restaurants",
    description: "Add a new restaurant.",
    body: `{
  "name": "string (required)",
  "cuisine": "string (required)",
  "location": "string (required)"
}`,
    response: `{
  "id": "5",
  "name": "Taco Fiesta",
  "cuisine": "Mexican",
  "location": "North Side",
  "ratings": [],
  "averageRating": 0
}`,
  },
  {
    method: "POST",
    path: "/api/restaurants/:id/rate",
    description: "Submit a rating (0–5) for a restaurant.",
    body: `{
  "rating": "number (required, 0-5)"
}`,
    response: `{
  "id": "1",
  "name": "Spice Garden",
  "ratings": [4, 5, 4, 3, 5],
  "averageRating": 4.2
}`,
  },
  {
    method: "PUT",
    path: "/api/restaurants/:id",
    description: "Update restaurant details.",
    body: `{
  "name": "string (optional)",
  "cuisine": "string (optional)",
  "location": "string (optional)"
}`,
    response: `{
  "id": "1",
  "name": "Spice Garden Deluxe",
  "cuisine": "Indian",
  "location": "Downtown",
  "ratings": [4, 5, 4, 3],
  "averageRating": 4.0
}`,
  },
  {
    method: "DELETE",
    path: "/api/restaurants/:id",
    description: "Delete a restaurant by its ID.",
    response: `{
  "message": "Restaurant deleted successfully"
}`,
  },
];

const methodColors: Record<string, string> = {
  GET: "bg-emerald-100 text-emerald-800",
  POST: "bg-blue-100 text-blue-800",
  PUT: "bg-amber-100 text-amber-800",
  DELETE: "bg-red-100 text-red-800",
};

const ApiDocs = () => {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b bg-card">
        <div className="container mx-auto max-w-4xl px-4 py-6">
          <Link
            to="/"
            className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-primary transition-colors mb-4"
          >
            <ArrowLeft size={16} /> Back to App
          </Link>
          <div className="flex items-center gap-3">
            <div className="rounded-full bg-primary p-2">
              <FileText size={24} className="text-primary-foreground" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-card-foreground">
                API Documentation
              </h1>
              <p className="text-sm text-muted-foreground">
                Restaurant Rater — Endpoint Reference
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto max-w-4xl px-4 py-8 space-y-4">
        <div className="rounded-lg border bg-secondary p-4">
          <h2 className="font-semibold text-secondary-foreground mb-1">Base URL</h2>
          <code className="text-sm text-primary font-mono">
            http://localhost:3001/api
          </code>
          <p className="text-sm text-muted-foreground mt-2">
            All endpoints accept and return <strong>JSON</strong>. Ratings must be integers from <strong>0 to 5</strong>.
          </p>
        </div>

        <div className="rounded-lg border bg-card p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-2">
            <KeyRound size={18} className="text-primary" />
            <h2 className="font-semibold text-card-foreground">Authentication</h2>
          </div>
          <p className="text-sm text-muted-foreground mb-3">
            All requests must include a valid API key in the{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-primary">
              Authorization
            </code>{" "}
            header:
          </p>
          <pre className="rounded-md bg-muted p-3 text-xs font-mono text-foreground overflow-x-auto mb-3">
            Authorization: Bearer rr_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
          </pre>
          <Link
            to="/api-keys"
            className="inline-flex items-center gap-1.5 rounded-md bg-primary px-3 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors"
          >
            <KeyRound size={14} /> Manage API Keys
          </Link>
        </div>

        {endpoints.map((ep, i) => (
          <div key={i} className="rounded-lg border bg-card p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-2">
              <span
                className={`rounded-md px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide ${methodColors[ep.method]}`}
              >
                {ep.method}
              </span>
              <code className="text-sm font-mono text-card-foreground">{ep.path}</code>
            </div>
            <p className="text-sm text-muted-foreground mb-3">{ep.description}</p>

            {ep.body && (
              <div className="mb-3">
                <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                  Request Body
                </h4>
                <pre className="rounded-md bg-muted p-3 text-xs font-mono text-foreground overflow-x-auto">
                  {ep.body}
                </pre>
              </div>
            )}

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-wide text-muted-foreground mb-1">
                Response
              </h4>
              <pre className="rounded-md bg-muted p-3 text-xs font-mono text-foreground overflow-x-auto">
                {ep.response}
              </pre>
            </div>
          </div>
        ))}
      </main>
    </div>
  );
};

export default ApiDocs;
