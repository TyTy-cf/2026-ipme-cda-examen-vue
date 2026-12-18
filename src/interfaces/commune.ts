import type { Commun } from '@/interfaces/commun.ts'

export interface ICommune extends Commun {
  codesPostaux: string[]
  population: number
}
