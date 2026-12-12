import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import type { SessionUser, SessionUserInput } from "@/types/api";

export const sessionUserKeys = {
  all: ["session-users"] as const,
};

// Every attendance record. The backend doesn't filter yet, so this covers all sessions.
export const useSessionUsers = (
  args?: Omit<UseQueryOptions<SessionUser[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: sessionUserKeys.all,
    queryFn: () =>
      api.get<SessionUser[]>("/session-users/").then((res) => res.data),
  });
};

// RSVP a user to a session
export const useJoinSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: SessionUserInput) =>
      api.post<SessionUser>("/session-users/", input).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionUserKeys.all }),
  });
};

// Cancel an RSVP, by the id of the session-user record
export const useLeaveSession = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (sessionUserId: number) =>
      api.delete(`/session-users/${sessionUserId}/`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: sessionUserKeys.all }),
  });
};
