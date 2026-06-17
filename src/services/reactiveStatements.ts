import { apiClient } from "@/lib/axios";
import type { ReactiveStatementSchema } from "@/services/schemas/reactiveStatements";
import type { ReactiveStatement } from "@/types/reactiveStatement";

export const fetchReactiveStatements = async (): Promise<
  ReactiveStatement[]
> => {
  const { data } = await apiClient.get<ReactiveStatementSchema[]>(
    "/documents?is_hot=true",
  );
  return data.map((rs) => ({
    id: rs.id_,
    filename: rs.filename,
    createdAt: new Date(rs.createdAt),
    updatedAt: new Date(rs.updatedAt),
    url: rs.fileUri,
    verified: false,
  }));
};
