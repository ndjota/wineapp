import { create } from 'zustand'
import { Wine, WineNode, WineEdge, SemanticView } from '@/types'
import { SEMANTIC_VIEWS, SAMPLE_WINES, dnaToPosition, relaxPositions, buildEdges } from '@/lib/wines'

interface AppState {
  wines: Wine[]
  nodes: WineNode[]
  edges: WineEdge[]
  selectedWine: Wine | null
  hoveredWineId: string | null
  activeView: SemanticView
  filterType: string
  cameraAngle: [number, number]
  setWines: (wines: Wine[]) => void
  selectWine: (wine: Wine | null) => void
  hoverWine: (id: string | null) => void
  setView: (view: SemanticView) => void
  setFilterType: (type: string) => void
  setCameraAngle: (angle: [number, number]) => void
}

function buildNodes(wines: Wine[], view: SemanticView): WineNode[] {
  const viewConfig = SEMANTIC_VIEWS.find(v => v.id === view)!
  const raw = wines.map(w => ({
    ...w,
    position: dnaToPosition(w, viewConfig),
    clusterId: w.type,
    centralityScore: (w.dna.complexity + w.dna.elegance) / 20,
  })) as WineNode[]
  return relaxPositions(raw)
}

export const useStore = create<AppState>((set, get) => ({
  wines: SAMPLE_WINES,
  nodes: buildNodes(SAMPLE_WINES, 'universe'),
  edges: buildEdges(SAMPLE_WINES),
  selectedWine: null,
  hoveredWineId: null,
  activeView: 'universe',
  filterType: 'all',
  cameraAngle: [0, 0],
  setWines: (wines) => set({ wines, nodes: buildNodes(wines, get().activeView), edges: buildEdges(wines) }),
  selectWine: (wine) => set({ selectedWine: wine }),
  hoverWine: (id) => set({ hoveredWineId: id }),
  setView: (view) => set({ activeView: view, nodes: buildNodes(get().wines, view) }),
  setFilterType: (type) => set({ filterType: type }),
  setCameraAngle: (angle) => set({ cameraAngle: angle }),
}))
