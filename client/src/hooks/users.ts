import { useQuery, UseQueryOptions } from "@tanstack/react-query";

import api from "@/lib/api";
import { User } from "@/types/api";

export const useUsers = (
  args?: Omit<UseQueryOptions<User[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["users"],
    queryFn: () => api.get<User[]>("/users/").then((res) => res.data),
  });
};

export const useUser = (
  id: number,
  args?: Omit<UseQueryOptions<User>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["users", id],
    queryFn: () => api.get<User>(`/users/${id}/`).then((res) => res.data),
  });
};
