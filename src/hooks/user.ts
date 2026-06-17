import { fetchUser } from "@/services/user";
import { useQuery } from "@tanstack/react-query";

export const useUser = () => {
  const { data, isLoading, error } = useQuery({
    queryKey: ["user"],
    queryFn: fetchUser,
  });
  return { user: data, isLoading, error };
};
