import { useQuery, UseQueryOptions } from "@tanstack/react-query";

import api from "@/lib/api";
import type { User } from "@/types/api";

export const userKeys = {
  all: ["users"] as const,
  detail: (id: number) => ["users", id] as const,
};

// Users are read-only on the backend, so there are no mutation hooks here
export const useUsers = (
  args?: Omit<UseQueryOptions<User[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: userKeys.all,
    queryFn: () => api.get<User[]>("/users/").then((res) => res.data),
  });
};

export const useUser = (
  id: number,
  args?: Omit<UseQueryOptions<User>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: userKeys.detail(id),
    queryFn: () => api.get<User>(`/users/${id}/`).then((res) => res.data),
  });
};
