import { apiRepository } from "@/lib/data/api/clientRepository";
import { mockRepository } from "@/lib/data/repositories/mockRepository";
import type { UnityRepository } from "@/lib/data/repositories/types";

const provider = process.env.NEXT_PUBLIC_DATA_PROVIDER ?? "mock";

export function getUnityRepository(): UnityRepository {
  return provider === "api" ? apiRepository : mockRepository;
}
