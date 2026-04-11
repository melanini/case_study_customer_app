import type { UnityRepository } from "@/lib/data/repositories/types";

export interface ApiClient {
  get<T>(path: string): Promise<T>;
  post<T>(path: string, payload: unknown): Promise<T>;
  patch<T>(path: string, payload: unknown): Promise<T>;
}

export interface RepositoryFactory {
  createRepository(): UnityRepository;
}
