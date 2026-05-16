export type WineType = 'tinto' | 'blanco' | 'rosado' | 'espumante' | 'dulce'

export interface WineDNA {
  body: number; acidity: number; tannin: number; sweetness: number
  alcohol: number; fruit: number; floral: number; spice: number
  oak: number; mineral: number; complexity: number; elegance: number
}

export interface Wine {
  id: string; name: string; winery: string; region: string; country: string
  varietal: string; vintage: number; price: number; type: WineType
  dna: WineDNA; description: string; pairings: string[]; temp: string
  image_url?: string; vinoteca_id?: string; stock?: number
}

export interface WineNode extends Wine {
  position: [number, number, number]
  clusterId?: string; centralityScore?: number
}

export interface WineEdge {
  source: string; target: string; weight: number; similarity: number
}

export type SemanticView = 'universe' | 'freshness' | 'structure' | 'complexity' | 'aromatic'

export interface ViewConfig {
  id: SemanticView; label: string
  dims: [keyof WineDNA, keyof WineDNA, keyof WineDNA]
  tint: string; description: string
}
