import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import { SessionUser } from "@/types/api";

export const useSessionUsers = (
  args?: Omit<UseQueryOptions<SessionUser[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["session-users"],
    queryFn: () =>
      api.get<SessionUser[]>("/session-users/").then((res) => res.data),
  });
};

export const useJoinSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<SessionUser, "id">) =>
      api.post<SessionUser>("/session-users/", data).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["session-users"] }),
  });
};

// takes the SessionUser id, not the session id
export const useLeaveSession = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.delete(`/session-users/${id}/`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["session-users"] }),
  });
};
