import { apiClient } from "@/lib/axios";
import type { UserSchema } from "@/services/schemas/user";
import type { User } from "@/types/user";

export const fetchUser = async (): Promise<User> => {
  const { data } = await apiClient.get<UserSchema>("/user");
  return { name: data.given_name };
};
