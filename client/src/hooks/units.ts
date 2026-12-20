import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import { Member, Unit } from "@/types/api";

// only returns units the logged in user is a member of
export const useUnits = (
  args?: Omit<UseQueryOptions<Unit[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["units"],
    queryFn: () => api.get<Unit[]>("/units/").then((res) => res.data),
  });
};

export const useUnit = (
  id: number,
  args?: Omit<UseQueryOptions<Unit>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["units", id],
    queryFn: () => api.get<Unit>(`/units/${id}/`).then((res) => res.data),
  });
};

export const useUnitMembers = (
  id: number,
  args?: Omit<UseQueryOptions<Member[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: ["units", id, "members"],
    queryFn: () =>
      api.get<Member[]>(`/units/${id}/members/`).then((res) => res.data),
  });
};

// joins the unit if one with the same name already exists, otherwise creates it
export const useAddUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (unitName: string) =>
      api
        .post<Unit>("/units/", { unit_name: unitName })
        .then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["units"] }),
  });
};

export const useLeaveUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.post(`/units/${id}/leave/`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["units"] }),
  });
};
