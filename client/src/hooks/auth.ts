import {
  useMutation,
  useQuery,
  useQueryClient,
  UseQueryOptions,
} from "@tanstack/react-query";

import api, { clearToken, getToken, setToken } from "@/lib/api";
import type {
  AuthResponse,
  LoginInput,
  RegisterInput,
  User,
} from "@/types/api";

export const authKeys = {
  me: ["auth", "me"] as const,
};

// The logged-in user. Only runs when a token is saved, so it won't 401 on the login page.
export const useMe = (
  args?: Omit<UseQueryOptions<User>, "queryKey" | "queryFn">,
) => {
  return useQuery({
    enabled: !!getToken(),
    ...args,
    queryKey: authKeys.me,
    queryFn: () => api.get<User>("/auth/me/").then((res) => res.data),
  });
};

export const useLogin = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: LoginInput) =>
      api.post<AuthResponse>("/auth/login/", input).then((res) => res.data),
    onSuccess: ({ token, user }) => {
      setToken(token);
      queryClient.setQueryData(authKeys.me, user);
    },
  });
};

export const useRegister = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (input: RegisterInput) =>
      api.post<AuthResponse>("/auth/register/", input).then((res) => res.data),
    onSuccess: ({ token, user }) => {
      setToken(token);
      queryClient.setQueryData(authKeys.me, user);
    },
  });
};

export const useLogout = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: () => api.post("/auth/logout/"),
    // Clear local state even if the request fails (e.g. token already expired)
    onSettled: () => {
      clearToken();
      queryClient.clear();
    },
  });
};
