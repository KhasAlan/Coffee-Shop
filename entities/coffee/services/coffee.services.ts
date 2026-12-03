
import { api } from "@/shared/api/api-instance";
import type { Coffee } from "../types/coffee.types";
import type {
  CreateCoffeeSchema,
  EditCoffeeSchema,
} from "../schema/coffee.schema";

export const coffeeService = {
  getAll: async (): Promise<Coffee[]> => {
    const { data } = await api.get<Coffee[]>("/coffee");
    return data;
  },

  getById: async (id: string): Promise<Coffee> => {
    const { data } = await api.get<Coffee>(`/coffee/${id}`);
    return data;
  },

  create: async (values: CreateCoffeeSchema): Promise<Coffee> => {
    const { data } = await api.post<Coffee>("/coffee", values);
    return data;
  },

  update: async (
    id: string,
    values: EditCoffeeSchema
  ): Promise<Coffee> => {
    const { data } = await api.patch<Coffee>(`/coffee/${id}`, values);
    return data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/coffee/${id}`);
  },
};
