import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import type { UserUnit, UserUnitInput } from "@/types/api";

export const userUnitKeys = {
  all: ["user-units"] as const,
};

// Every user-unit link. The backend doesn't filter yet, so this is all users, not just "me".
export const useUserUnits = (
  args?: Omit<UseQueryOptions<UserUnit[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: userUnitKeys.all,
    queryFn: () => api.get<UserUnit[]>("/user-units/").then((res) => res.data),
  });
};

// Enrol a user in a unit
export const useJoinUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UserUnitInput) =>
      api.post<UserUnit>("/user-units/", input).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: userUnitKeys.all }),
  });
};

// Remove a user from a unit, by the id of the user-unit link
export const useLeaveUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (userUnitId: number) =>
      api.delete(`/user-units/${userUnitId}/`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: userUnitKeys.all }),
  });
};
