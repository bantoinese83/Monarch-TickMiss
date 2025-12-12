import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { anonymousAuth, register, getCurrentUser, logout as apiLogout } from "../api/auth";
import { User } from "../types/models";

export function useAuth() {
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery({
    queryKey: ["user"],
    queryFn: getCurrentUser,
    retry: false,
    staleTime: Infinity,
  });

  const anonymousLoginMutation = useMutation({
    mutationFn: anonymousAuth,
    onSuccess: (data) => {
      queryClient.setQueryData(["user"], { id: data.userId });
    },
  });

  const registerMutation = useMutation({
    mutationFn: register,
    onSuccess: (newUser) => {
      queryClient.setQueryData(["user"], newUser);
    },
  });

  const logoutMutation = useMutation({
    mutationFn: apiLogout,
    onSuccess: () => {
      queryClient.clear();
    },
  });

  return {
    user: user as User | undefined,
    isLoading,
    isAuthenticated: !!user,
    anonymousLogin: anonymousLoginMutation.mutateAsync,
    register: registerMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
  };
}

