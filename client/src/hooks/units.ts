import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api from "@/lib/api";
import { Unit } from "@/types/api";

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

export const useCreateUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (unit: Omit<Unit, "id">) =>
      api.post<Unit>("/units/", unit).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["units"] }),
  });
};

export const useUpdateUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, ...changes }: Partial<Unit> & { id: number }) =>
      api.patch<Unit>(`/units/${id}/`, changes).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["units"] }),
  });
};

export const useDeleteUnit = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: number) => api.delete(`/units/${id}/`),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["units"] }),
  });
};
