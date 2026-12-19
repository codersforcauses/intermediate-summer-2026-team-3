import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import { UserUnit } from "@/types/api";

// TODO: backend returns every user's units for now, filter to current user once that's added
export const useUserUnits = (
  args?: Omit<UseQueryOptions<UserUnit[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["user-units"],
    queryFn: () => api.get<UserUnit[]>("/user-units/").then((res) => res.data),
  });
};

export const useJoinUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: Omit<UserUnit, "id">) =>
      api.post<UserUnit>("/user-units/", data).then((res) => res.data),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["user-units"] }),
  });
};

// takes the UserUnit id, not the unit id
export const useLeaveUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.delete(`/user-units/${id}/`),
    onSuccess: () =>
      queryClient.invalidateQueries({ queryKey: ["user-units"] }),
  });
};
