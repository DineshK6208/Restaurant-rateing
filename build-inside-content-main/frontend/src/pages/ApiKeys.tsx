import { ArrowLeft, KeyRound } from "lucide-react";
import { Link } from "react-router-dom";
import ApiKeyManager from "@/components/ApiKeyManager";

const ApiKeys = () => {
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
                            <KeyRound size={24} className="text-primary-foreground" />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-card-foreground">
                                API Keys
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Manage your authentication keys for the Restaurant Rater API
                            </p>
                        </div>
                    </div>
                </div>
            </header>

            <main className="container mx-auto max-w-4xl px-4 py-8 space-y-6">
                {/* How-to block */}
                <div className="rounded-xl border bg-secondary p-5">
                    <h2 className="font-semibold text-secondary-foreground mb-1">
                        How to authenticate
                    </h2>
                    <p className="text-sm text-muted-foreground mb-3">
                        Include your API key in every request using the{" "}
                        <code className="rounded bg-muted px-1.5 py-0.5 text-xs font-mono text-primary">
                            Authorization
                        </code>{" "}
                        header:
                    </p>
                    <pre className="rounded-md bg-muted p-3 text-xs font-mono text-foreground overflow-x-auto">
                        Authorization: Bearer rr_live_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
                    </pre>
                </div>

                <ApiKeyManager />
            </main>
        </div>
    );
};

export default ApiKeys;
