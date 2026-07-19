export type HouseId = 'stone' | 'tide' | 'storm' | 'flame'

export interface House {
  id: HouseId
  name: string
  color: string
  colorDark: string
  motif: string
  tagline: string
}

export const HOUSES: House[] = [
  {
    id: 'stone',
    name: 'House of Stone',
    color: '#6B4A2F',
    colorDark: '#4A3320',
    motif: 'mountain + shield',
    tagline: 'Steadfast as the mountain, unshaken in purpose.',
  },
  {
    id: 'tide',
    name: 'House of Tide',
    color: '#1E5A7A',
    colorDark: '#153F56',
    motif: 'wave + scale',
    tagline: 'Deep as the current, patient in pursuit of truth.',
  },
  {
    id: 'storm',
    name: 'House of Storm',
    color: '#4A4E54',
    colorDark: '#33363B',
    motif: 'lightning + cloud',
    tagline: 'Swift as lightning, sharp in every question.',
  },
  {
    id: 'flame',
    name: 'House of Flame',
    color: '#8B2E2E',
    colorDark: '#611F1F',
    motif: 'flame + ember',
    tagline: 'Bold as fire, bright in every discovery.',
  },
]

export function getHouse(id: HouseId | string | undefined): House | undefined {
  return HOUSES.find((h) => h.id === id)
}
