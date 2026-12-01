import { useCallback, useEffect, useState } from "react";

export interface PlannerItem {
  id: number;
  title: string;
  description: string;
  status: "pending" | "in-progress" | "completed";
}

interface CreatePlannerItem {
  title: string;
  description: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL;

export function usePlanner() {
  const [items, setItems] = useState<PlannerItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/planner`);

      if (!response.ok) {
        throw new Error("Failed to fetch planner items");
      }

      const data: PlannerItem[] = await response.json();
      setItems(data);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }, []);

  const createItem = async (payload: CreatePlannerItem) => {
    setLoading(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/planner`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error("Failed to create planner item");
      }

      const createdItem: PlannerItem = await response.json();

      setItems((prev) => [...prev, createdItem]);

      return createdItem;
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
      throw err;
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, [fetchItems]);

  return {
    items,
    loading,
    error,
    fetchItems,
    createItem,
  };
}