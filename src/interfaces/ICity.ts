import type { IGeoEntity } from '@/interfaces/IGeoEntity.ts'

export interface ICity extends IGeoEntity {
  population: number
  codeDepartement: string
  codesPostaux: string[];
}
