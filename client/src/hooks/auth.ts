import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api, { clearToken, getToken, setToken } from "@/lib/api";
import { AuthResponse, LoginData, RegisterData, User } from "@/types/api";

export const ME_KEY = ["me"];

export const useMe = (
  args?: Omit<UseQueryOptions<User>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    enabled: !!getToken(),
    ...args,
    queryKey: ME_KEY,
    queryFn: () => api.get<User>("/auth/me/").then((res) => res.data),
  });
};

const useAuthMutation = <T>(url: string) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: T) =>
      api.post<AuthResponse>(url, data).then((res) => res.data),
    onSuccess: ({ token, user }) => {
      setToken(token);
      queryClient.setQueryData(ME_KEY, user);
    },
  });
};

export const useLogin = () => useAuthMutation<LoginData>("/auth/login/");

export const useRegister = () =>
  useAuthMutation<RegisterData>("/auth/register/");

export const useLogout = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () => api.post("/auth/logout/"),
    // still log out locally if the token was already invalid
    onSettled: () => {
      clearToken();
      queryClient.clear();
    },
  });
};
