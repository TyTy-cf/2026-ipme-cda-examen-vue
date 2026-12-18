import type { IRegion } from '@/interfaces/IRegion.ts'

export interface ICommune extends IRegion {
  codesPostaux: string[]
  population: number
}
