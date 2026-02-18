import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api } from "@shared/routes"; // Using the routes manifest!

// ============================================
// STATUS HOOKS
// ============================================

export function useServerStatus() {
  return useQuery({
    queryKey: [api.status.get.path],
    queryFn: async () => {
      const res = await fetch(api.status.get.path);
      if (!res.ok) throw new Error("Failed to fetch server status");
      // Use Zod to parse the response if desired, or trust the type inference
      return await res.json() as { online: boolean; players: { online: number; max: number }; version?: string; motd?: string };
    },
    refetchInterval: 30000, // Refresh every 30s
  });
}

// ============================================
// UPDATE HOOKS
// ============================================

export function useUpdates() {
  return useQuery({
    queryKey: [api.updates.list.path],
    queryFn: async () => {
      const res = await fetch(api.updates.list.path);
      if (!res.ok) throw new Error("Failed to fetch updates");
      return await res.json() as Array<{ id: number; title: string; content: string; createdAt: string }>;
    },
  });
}

// Type for the mutation input based on the route schema
type CreateUpdateInput = {
  title: string;
  content: string;
  password?: string;
};

export function useCreateUpdate() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: CreateUpdateInput) => {
      const res = await fetch(api.updates.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || "Failed to create update");
      }
      return await res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [api.updates.list.path] });
    },
  });
}
