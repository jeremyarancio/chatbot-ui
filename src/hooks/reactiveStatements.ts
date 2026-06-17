import { useQuery } from "@tanstack/react-query";
import { fetchReactiveStatements } from "@/services/reactiveStatements";

export const useReactiveStatements = () => {
  const { data, isLoading, isError } = useQuery({
    queryKey: ["reactiveStatements"],
    queryFn: fetchReactiveStatements,
  });
  return { reactiveStatements: data ?? [], isLoading, isError };
};
