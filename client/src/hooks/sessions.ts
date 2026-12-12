import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import type { Session, SessionInput } from "@/types/api";

export const sessionKeys = {
  all: ["sessions"] as const,
  detail: (id: number) => ["sessions", id] as const,
};

export const useSessions = (
  args?: Omit<UseQueryOptions<Session[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: sessionKeys.all,
    queryFn: () => api.get<Session[]>("/sessions/").then((res) => res.data),
  });
};

export const useSession = (
  id: number,
  args?: Omit<UseQueryOptions<Session>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: sessionKeys.detail(id),
    queryFn: () => api.get<Session>(`/sessions/${id}/`).then((res) => res.data),
  });
};

export const useCreateSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SessionInput) =>
      api.post<Session>("/sessions/", input).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionKeys.all }),
  });
};

export const useUpdateSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: Partial<SessionInput> & { id: number }) =>
      api.patch<Session>(`/sessions/${id}/`, input).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionKeys.all }),
  });
};

export const useDeleteSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/sessions/${id}/`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionKeys.all }),
  });
};
