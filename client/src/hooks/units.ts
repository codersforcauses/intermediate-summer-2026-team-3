import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import type { Unit, UnitInput } from "@/types/api";

export const unitKeys = {
  all: ["units"] as const,
  detail: (id: number) => ["units", id] as const,
};

export const useUnits = (
  args?: Omit<UseQueryOptions<Unit[]>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: unitKeys.all,
    queryFn: () => api.get<Unit[]>("/units/").then((res) => res.data),
  });
};

export const useUnit = (
  id: number,
  args?: Omit<UseQueryOptions<Unit>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    ...args,
    queryKey: unitKeys.detail(id),
    queryFn: () => api.get<Unit>(`/units/${id}/`).then((res) => res.data),
  });
};

export const useCreateUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: UnitInput) =>
      api.post<Unit>("/units/", input).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: unitKeys.all }),
  });
};

export const useUpdateUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, ...input }: Partial<UnitInput> & { id: number }) =>
      api.patch<Unit>(`/units/${id}/`, input).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: unitKeys.all }),
  });
};

export const useDeleteUnit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: number) => api.delete(`/units/${id}/`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: unitKeys.all }),
  });
};
