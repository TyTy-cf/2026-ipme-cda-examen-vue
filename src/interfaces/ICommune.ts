import type {IRessource} from "@/interfaces/IRessource.ts";

export interface ICommune extends IRessource {
  codesPostaux: string[];
  population: number;
}
