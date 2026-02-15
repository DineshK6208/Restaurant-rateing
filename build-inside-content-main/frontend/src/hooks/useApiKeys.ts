import { useState, useEffect, useCallback } from "react";
import {
  getApiKeys,
  createApiKey,
  revokeApiKey,
  type ApiKey,
} from "@/lib/apiKeyApi";

export type { ApiKey };

const ACTIVE_KEY_STORAGE = "restaurant-rater-active-key";

export function useApiKeys() {
  const [keys, setKeys] = useState<ApiKey[]>([]);
  const [loading, setLoading] = useState(true);

  // Load keys from the backend on mount
  useEffect(() => {
    getApiKeys()
      .then((data) => {
        setKeys(data);
        // If there's no active key stored but we have keys, auto-select the first one
        const activeKey = localStorage.getItem(ACTIVE_KEY_STORAGE);
        if (!activeKey && data.length > 0) {
          localStorage.setItem(ACTIVE_KEY_STORAGE, data[0].key);
        }
      })
      .catch((err) => console.error("Failed to load API keys:", err))
      .finally(() => setLoading(false));
  }, []);

  const generateKey = useCallback(async (name: string) => {
    const newKey = await createApiKey(name);
    setKeys((prev) => [newKey, ...prev]);

    // Auto-set as active if it's the first key
    const activeKey = localStorage.getItem(ACTIVE_KEY_STORAGE);
    if (!activeKey) {
      localStorage.setItem(ACTIVE_KEY_STORAGE, newKey.key);
    }

    return newKey;
  }, []);

  const deleteKey = useCallback(async (id: string) => {
    const keyToDelete = keys.find((k) => k.id === id);

    await revokeApiKey(id);
    setKeys((prev) => prev.filter((k) => k.id !== id));

    // If the revoked key was the active one, clear it
    if (keyToDelete) {
      const activeKey = localStorage.getItem(ACTIVE_KEY_STORAGE);
      if (activeKey === keyToDelete.key) {
        localStorage.removeItem(ACTIVE_KEY_STORAGE);
      }
    }
  }, [keys]);

  const setActiveKey = useCallback((key: string) => {
    localStorage.setItem(ACTIVE_KEY_STORAGE, key);
  }, []);

  const getActiveKey = useCallback(() => {
    return localStorage.getItem(ACTIVE_KEY_STORAGE);
  }, []);

  return { keys, loading, generateKey, revokeKey: deleteKey, setActiveKey, getActiveKey };
}
