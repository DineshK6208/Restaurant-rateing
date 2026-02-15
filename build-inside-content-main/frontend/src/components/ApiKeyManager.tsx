import { useState } from "react";
import { Key, Copy, Trash2, Plus, Eye, EyeOff, ShieldCheck, Check } from "lucide-react";
import { useApiKeys, type ApiKey } from "@/hooks/useApiKeys";
import { toast } from "sonner";

function maskKey(key: string): string {
    if (key.length <= 12) return key;
    return key.slice(0, 10) + "••••••••••••" + key.slice(-4);
}

function formatDate(iso: string): string {
    return new Date(iso).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
    });
}

const ApiKeyManager = () => {
    const { keys, loading, generateKey, revokeKey, setActiveKey, getActiveKey } = useApiKeys();
    const [name, setName] = useState("");
    const [revealedIds, setRevealedIds] = useState<Set<string>>(new Set());

    const activeKey = getActiveKey();

    const handleGenerate = async () => {
        try {
            const newKey = await generateKey(name);
            setName("");
            // Auto-set as active
            setActiveKey(newKey.key);
            toast.success("API key generated!", {
                description: `Key "${newKey.name}" is ready to use.`,
            });
        } catch {
            toast.error("Failed to generate API key.");
        }
    };

    const handleCopy = async (key: string) => {
        try {
            await navigator.clipboard.writeText(key);
            toast.success("Copied to clipboard!");
        } catch {
            toast.error("Failed to copy. Please copy manually.");
        }
    };

    const handleRevoke = async (apiKey: ApiKey) => {
        try {
            await revokeKey(apiKey.id);
            toast("Key revoked", {
                description: `"${apiKey.name}" has been permanently deleted.`,
            });
        } catch {
            toast.error("Failed to revoke API key.");
        }
    };

    const handleSetActive = (key: string) => {
        setActiveKey(key);
        toast.success("Active API key updated!");
    };

    const toggleReveal = (id: string) => {
        setRevealedIds((prev) => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <div className="space-y-6">
            {/* Generate Key Form */}
            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-card-foreground mb-1 flex items-center gap-2">
                    <Plus size={20} className="text-primary" />
                    Generate New Key
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                    Create a new API key to authenticate your requests.
                </p>
                <div className="flex gap-3">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleGenerate()}
                        placeholder="Key name (e.g. Production, Testing)"
                        className="flex-1 rounded-lg border border-input bg-background px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 transition-all"
                    />
                    <button
                        onClick={handleGenerate}
                        className="inline-flex items-center gap-2 rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground hover:bg-primary/90 active:scale-[0.98] transition-all shadow-sm"
                    >
                        <Key size={16} />
                        Generate
                    </button>
                </div>
            </div>

            {/* Key List */}
            <div className="rounded-xl border bg-card p-6 shadow-sm">
                <h2 className="text-lg font-semibold text-card-foreground mb-1 flex items-center gap-2">
                    <ShieldCheck size={20} className="text-primary" />
                    Your API Keys
                </h2>
                <p className="text-sm text-muted-foreground mb-4">
                    {loading
                        ? "Loading keys..."
                        : keys.length === 0
                            ? "No keys yet. Generate one above to get started."
                            : `${keys.length} active key${keys.length !== 1 ? "s" : ""}`}
                </p>

                {!loading && keys.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-10 text-center">
                        <div className="rounded-full bg-muted p-4 mb-4">
                            <Key size={32} className="text-muted-foreground" />
                        </div>
                        <p className="text-sm text-muted-foreground max-w-xs">
                            API keys allow you to authenticate requests to the Restaurant Rater API. Generate your first key to get started.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {keys.map((apiKey) => {
                            const isRevealed = revealedIds.has(apiKey.id);
                            const isActive = activeKey === apiKey.key;
                            return (
                                <div
                                    key={apiKey.id}
                                    className={`group rounded-lg border p-4 transition-all ${isActive
                                            ? "border-primary/50 bg-primary/5"
                                            : "bg-background hover:border-primary/30"
                                        }`}
                                >
                                    <div className="flex items-start justify-between gap-3 mb-2">
                                        <div className="min-w-0">
                                            <div className="flex items-center gap-2">
                                                <h3 className="text-sm font-semibold text-foreground truncate">
                                                    {apiKey.name}
                                                </h3>
                                                {isActive && (
                                                    <span className="inline-flex items-center gap-1 rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                                        <Check size={10} /> Active
                                                    </span>
                                                )}
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-0.5">
                                                Created {formatDate(apiKey.createdAt)}
                                            </p>
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                            {!isActive && (
                                                <button
                                                    onClick={() => handleSetActive(apiKey.key)}
                                                    className="rounded-md px-2 py-1 text-xs font-medium text-primary hover:bg-primary/10 transition-colors"
                                                    title="Set as active key"
                                                >
                                                    Use
                                                </button>
                                            )}
                                            <button
                                                onClick={() => toggleReveal(apiKey.id)}
                                                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                title={isRevealed ? "Hide key" : "Reveal key"}
                                            >
                                                {isRevealed ? <EyeOff size={15} /> : <Eye size={15} />}
                                            </button>
                                            <button
                                                onClick={() => handleCopy(apiKey.key)}
                                                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted transition-colors"
                                                title="Copy key"
                                            >
                                                <Copy size={15} />
                                            </button>
                                            <button
                                                onClick={() => handleRevoke(apiKey)}
                                                className="rounded-md p-1.5 text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
                                                title="Revoke key"
                                            >
                                                <Trash2 size={15} />
                                            </button>
                                        </div>
                                    </div>
                                    <div className="rounded-md bg-muted px-3 py-2">
                                        <code className="text-xs font-mono text-foreground break-all select-all">
                                            {isRevealed ? apiKey.key : maskKey(apiKey.key)}
                                        </code>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ApiKeyManager;
