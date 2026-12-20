import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import { Session } from "@/types/api";

export const useSessions = (
  args?: Omit<UseQueryOptions<Session[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["sessions"],
    queryFn: () => api.get<Session[]>("/sessions/").then((res) => res.data),
  });
};

export const useSession = (
  id: number,
  args?: Omit<UseQueryOptions<Session>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["sessions", id],
    queryFn: () => api.get<Session>(`/sessions/${id}/`).then((res) => res.data),
  });
};

export const useCreateSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (session: Omit<Session, "id">) =>
      api.post<Session>("/sessions/", session).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
  });
};

export const useUpdateSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...changes }: Partial<Session> & { id: number }) =>
      api.patch<Session>(`/sessions/${id}/`, changes).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
  });
};

export const useDeleteSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.delete(`/sessions/${id}/`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["sessions"] }),
  });
};
