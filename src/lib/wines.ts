import { Wine, WineDNA, WineNode, WineEdge, ViewConfig, SemanticView } from '@/types'

export const DNA_KEYS: (keyof WineDNA)[] = ['body','acidity','tannin','sweetness','alcohol','fruit','floral','spice','oak','mineral','complexity','elegance']

export const DNA_LABELS: Record<keyof WineDNA, string> = {
  body:'Cuerpo', acidity:'Acidez', tannin:'Taninos', sweetness:'Dulzor',
  alcohol:'Alcohol', fruit:'Fruta', floral:'Floral', spice:'Especias',
  oak:'Madera', mineral:'Mineralidad', complexity:'Complejidad', elegance:'Elegancia'
}

export const TYPE_CONFIG = {
  tinto:     { color:'#C4384F', glow:'#8B1A2C', label:'Tinto' },
  blanco:    { color:'#D4A843', glow:'#8B6A10', label:'Blanco' },
  rosado:    { color:'#D4789A', glow:'#8B3055', label:'Rosado' },
  espumante: { color:'#6899D4', glow:'#1A4A8C', label:'Espumante' },
  dulce:     { color:'#C49A6C', glow:'#7A5030', label:'Dulce' },
}

export const SEMANTIC_VIEWS: ViewConfig[] = [
  { id:'universe',   label:'Universo',    dims:['body','complexity','elegance'],  tint:'#C9A060', description:'Visión global' },
  { id:'freshness',  label:'Frescura',    dims:['acidity','fruit','mineral'],     tint:'#6899D4', description:'Acidez · Fruta · Mineralidad' },
  { id:'structure',  label:'Estructura',  dims:['body','tannin','oak'],           tint:'#C4384F', description:'Cuerpo · Taninos · Madera' },
  { id:'complexity', label:'Complejidad', dims:['complexity','elegance','spice'], tint:'#9B6FD4', description:'Complejidad · Elegancia · Especias' },
  { id:'aromatic',   label:'Aromas',      dims:['fruit','floral','spice'],        tint:'#4DB87A', description:'Fruta · Floral · Especias' },
]

export const SAMPLE_WINES: Wine[] = [
  { id:'w01', name:'Gran Reserva Malbec', winery:'Catena Zapata', region:'Luján de Cuyo', country:'Argentina', varietal:'Malbec', vintage:2020, price:85, type:'tinto', dna:{body:9.2,acidity:6.5,tannin:8.8,sweetness:1.2,alcohol:14.5,fruit:8.5,floral:3.2,spice:7.8,oak:7.2,mineral:9.5,complexity:9.0,elegance:9.3}, description:'Profundo y complejo. Ciruela negra, violeta y cacao. Taninos sedosos de larga guarda.', pairings:['Asado','Cordero','Quesos añejos'], temp:'16-18°C' },
  { id:'w02', name:'Estate Malbec', winery:'Achaval Ferrer', region:'Perdriel', country:'Argentina', varietal:'Malbec', vintage:2021, price:55, type:'tinto', dna:{body:8.5,acidity:6.8,tannin:8.2,sweetness:1.5,alcohol:14.0,fruit:8.2,floral:3.5,spice:7.0,oak:6.5,mineral:8.8,complexity:8.5,elegance:8.0}, description:'Elegante expresión de altura. Fruta roja madura, especias y tierra húmeda.', pairings:['Costillas','Empanadas','Pasta bolognesa'], temp:'16-17°C' },
  { id:'w03', name:'Cabernet Premium', winery:'Luigi Bosca', region:'Maipú', country:'Argentina', varietal:'Cabernet Sauvignon', vintage:2020, price:42, type:'tinto', dna:{body:8.8,acidity:7.2,tannin:9.0,sweetness:1.0,alcohol:14.2,fruit:7.8,floral:2.8,spice:8.5,oak:8.0,mineral:8.5,complexity:8.2,elegance:8.0}, description:'Estructurado y clásico. Grosella negra, cedro, tabaco fino. Final especiado.', pairings:['Bife','Queso manchego','Estofados'], temp:'17-18°C' },
  { id:'w04', name:'Pinot Noir Valle de Uco', winery:'O. Fournier', region:'Valle de Uco', country:'Argentina', varietal:'Pinot Noir', vintage:2021, price:48, type:'tinto', dna:{body:5.5,acidity:8.5,tannin:3.8,sweetness:2.0,alcohol:13.2,fruit:7.0,floral:6.5,spice:4.5,oak:4.2,mineral:7.5,complexity:8.5,elegance:9.0}, description:'Delicado y sutil. Cerezas frescas, rosas, tierra y mineralidad elegante.', pairings:['Salmón','Pato','Hongos salteados'], temp:'14-16°C' },
  { id:'w05', name:'Chardonnay Sur de los Andes', winery:'Clos de los Siete', region:'Valle de Uco', country:'Argentina', varietal:'Chardonnay', vintage:2022, price:38, type:'blanco', dna:{body:5.8,acidity:9.0,tannin:1.2,sweetness:2.5,alcohol:13.5,fruit:7.2,floral:7.8,spice:3.2,oak:5.5,mineral:7.0,complexity:7.2,elegance:7.8}, description:'Fresco y mineral. Manzana verde, pera, flores blancas. Madera bien integrada.', pairings:['Mariscos','Pollo al limón','Queso brie'], temp:'10-12°C' },
  { id:'w06', name:'Torrontés Alta Expresión', winery:'Colomé', region:'Calchaquí', country:'Argentina', varietal:'Torrontés', vintage:2023, price:25, type:'blanco', dna:{body:4.2,acidity:9.5,tannin:0.8,sweetness:4.5,alcohol:13.0,fruit:6.8,floral:9.8,spice:2.0,oak:4.8,mineral:6.5,complexity:6.0,elegance:7.2}, description:'Perfumado y aromático. Rosa mosqueta, durazno, jazmín. Fresco y vivaz.', pairings:['Ceviche','Ensaladas','Queso de cabra'], temp:'8-10°C' },
  { id:'w07', name:'Malbec Rosé de Terruño', winery:'Zuccardi', region:'Maipú', country:'Argentina', varietal:'Malbec', vintage:2023, price:22, type:'rosado', dna:{body:4.5,acidity:9.2,tannin:1.5,sweetness:3.8,alcohol:13.2,fruit:7.5,floral:7.5,spice:2.5,oak:3.0,mineral:6.0,complexity:6.5,elegance:7.0}, description:'Vivaz y frutal. Fresa, sandía, pétalos de rosa. Refrescante y de grato final.', pairings:['Carpaccio','Sushi','Vegetales grillados'], temp:'8-10°C' },
  { id:'w08', name:'Syrah Patagonia', winery:'Humberto Canale', region:'Río Negro', country:'Argentina', varietal:'Syrah', vintage:2020, price:45, type:'tinto', dna:{body:8.0,acidity:7.8,tannin:7.5,sweetness:1.5,alcohol:14.0,fruit:7.5,floral:4.5,spice:9.5,oak:6.5,mineral:8.0,complexity:8.0,elegance:8.5}, description:'Intenso y especiado. Pimienta negra, aceitunas, frutas oscuras. Toques ahumados.', pairings:['Cordero especiado','Jabalí','Quesos maduros'], temp:'16-17°C' },
  { id:'w09', name:'Cabernet Franc Reserve', winery:'Clos Maggiore', region:'Valle de Uco', country:'Argentina', varietal:'Cabernet Franc', vintage:2021, price:52, type:'tinto', dna:{body:7.2,acidity:8.0,tannin:7.0,sweetness:1.8,alcohol:13.8,fruit:7.0,floral:5.5,spice:8.0,oak:5.5,mineral:8.5,complexity:8.8,elegance:8.8}, description:'Elegante y aromático. Pimiento rojo, violeta, regaliz. Cuerpo medio, final largo.', pairings:['Pollo al horno','Vegetales asados','Emmental'], temp:'15-16°C' },
  { id:'w10', name:'Val de Flores Grand Cru', winery:'Cheval des Andes', region:'Luján de Cuyo', country:'Argentina', varietal:'Blend', vintage:2019, price:120, type:'tinto', dna:{body:9.5,acidity:7.0,tannin:9.2,sweetness:1.0,alcohol:14.5,fruit:9.0,floral:4.0,spice:8.5,oak:9.0,mineral:9.8,complexity:9.5,elegance:9.8}, description:'Icónico y profundo. Expresión máxima del terroir mendocino. Complejidad extraordinaria.', pairings:['Cordero al horno','Rib eye','Ocasiones especiales'], temp:'17-18°C' },
  { id:'w11', name:'Sauvignon Blanc Patagónico', winery:'Humberto Canale', region:'Río Negro', country:'Argentina', varietal:'Sauvignon Blanc', vintage:2023, price:28, type:'blanco', dna:{body:4.0,acidity:9.8,tannin:0.5,sweetness:2.2,alcohol:12.8,fruit:6.5,floral:9.2,spice:3.5,oak:3.0,mineral:6.5,complexity:7.0,elegance:7.5}, description:'Vibrante y cítrico. Pomelo, hierbas frescas, mineralidad marcada.', pairings:['Pescado','Vegetales','Quesos frescos'], temp:'8-10°C' },
  { id:'w12', name:'Bonarda Gran Reserva', winery:'Finca Decero', region:'Agrelo', country:'Argentina', varietal:'Bonarda', vintage:2020, price:35, type:'tinto', dna:{body:7.5,acidity:7.5,tannin:6.5,sweetness:2.8,alcohol:13.5,fruit:8.8,floral:3.8,spice:6.5,oak:5.8,mineral:7.5,complexity:7.8,elegance:7.5}, description:'Frutal y accesible. Ciruela, frambuesa, vainilla. Fresco y muy bebible.', pairings:['Pizza','Hamburguesa','Pasta al tomate'], temp:'15-16°C' },
  { id:'w13', name:'Malbec Noir de Noir', winery:'Mendel Wines', region:'Luján de Cuyo', country:'Argentina', varietal:'Malbec', vintage:2019, price:95, type:'tinto', dna:{body:9.0,acidity:6.2,tannin:9.5,sweetness:1.0,alcohol:14.8,fruit:9.2,floral:2.5,spice:8.2,oak:8.8,mineral:9.5,complexity:9.2,elegance:9.5}, description:'Excepcional. Ciruela negra, chocolate, cuero. Taninos monumentales, 20 años de guarda.', pairings:['Bife en sangre','Caza mayor','Trufas'], temp:'17-18°C' },
  { id:'w14', name:'Viognier del Pedernal', winery:'Zonda Wines', region:'Valle del Pedernal', country:'Argentina', varietal:'Viognier', vintage:2022, price:32, type:'blanco', dna:{body:5.5,acidity:8.2,tannin:0.8,sweetness:5.8,alcohol:13.5,fruit:7.5,floral:9.5,spice:4.5,oak:5.2,mineral:7.0,complexity:7.5,elegance:8.0}, description:'Exótico y opulento. Damasco, durazno amarillo, vainilla y especias orientales.', pairings:['Curry suave','Comida asiática','Pollo especiado'], temp:'10-12°C' },
  { id:'w15', name:'Tempranillo Gaucho', winery:'Sophenia', region:'Tunuyán', country:'Argentina', varietal:'Tempranillo', vintage:2021, price:38, type:'tinto', dna:{body:7.8,acidity:7.8,tannin:7.2,sweetness:1.5,alcohol:13.8,fruit:7.8,floral:4.2,spice:7.5,oak:6.8,mineral:8.0,complexity:8.2,elegance:8.0}, description:'Vibrante y equilibrado. Cereza, hierbas, bálsamo. Frescura patagónica.', pairings:['Cordero','Tapas','Quesos curados'], temp:'15-16°C' },
  { id:'w16', name:'Malbec Alta Altitud', winery:'El Esteco', region:'Cafayate', country:'Argentina', varietal:'Malbec', vintage:2020, price:62, type:'tinto', dna:{body:8.8,acidity:6.0,tannin:8.5,sweetness:3.5,alcohol:15.0,fruit:9.0,floral:3.8,spice:8.0,oak:8.5,mineral:9.0,complexity:8.8,elegance:9.0}, description:'Potente y concentrado. Ciruela madura, mora, chocolate. Norte argentino de altura.', pairings:['Cordero al horno','Estofado de cabra','Provolone'], temp:'17-18°C' },
  { id:'w17', name:'Blanc de Blancs', winery:'Chandon Argentina', region:'Agrelo', country:'Argentina', varietal:'Chardonnay', vintage:2022, price:30, type:'espumante', dna:{body:3.5,acidity:10.0,tannin:0.8,sweetness:3.5,alcohol:12.0,fruit:6.5,floral:8.0,spice:2.5,oak:2.5,mineral:6.5,complexity:6.8,elegance:8.5}, description:'Fino y elegante. Brioche, limón, manzana verde. Burbujas persistentes y vivas.', pairings:['Ostras','Canapés','Brindis'], temp:'6-8°C' },
  { id:'w18', name:'Merlot Suelo Calcáreo', winery:'Renacer', region:'Perdriel', country:'Argentina', varietal:'Merlot', vintage:2021, price:40, type:'tinto', dna:{body:7.0,acidity:7.2,tannin:6.2,sweetness:2.5,alcohol:13.5,fruit:8.2,floral:4.8,spice:6.0,oak:6.2,mineral:7.5,complexity:7.8,elegance:8.0}, description:'Suave y aterciopelado. Ciruela, chocolate con leche, vainilla. Accesible y generoso.', pairings:['Pasta a la crema','Pollo relleno','Camembert'], temp:'15-17°C' },
]

export function computeSimilarity(a: Wine, b: Wine): number {
  const dist = Math.sqrt(DNA_KEYS.reduce((sum, k) => sum + Math.pow(a.dna[k] - b.dna[k], 2), 0))
  return Math.max(0, Math.min(100, Math.round(100 - dist * 5)))
}

export function dnaToPosition(wine: Wine, view: ViewConfig): [number, number, number] {
  const [dx, dy, dz] = view.dims
  return [(wine.dna[dx]/10 - 0.5)*2.4, (wine.dna[dy]/10 - 0.5)*2.4, (wine.dna[dz]/10 - 0.5)*2.4]
}

export function relaxPositions(nodes: WineNode[]): WineNode[] {
  const result = nodes.map(n => ({ ...n, position: [...n.position] as [number,number,number] }))
  for (let iter = 0; iter < 80; iter++) {
    for (let i = 0; i < result.length; i++) {
      for (let j = i+1; j < result.length; j++) {
        const [ax,ay,az] = result[i].position
        const [bx,by,bz] = result[j].position
        const dx=bx-ax, dy=by-ay, dz=bz-az
        const dist = Math.sqrt(dx*dx+dy*dy+dz*dz) || 0.001
        if (dist < 0.45) {
          const f = (0.45-dist)/dist*0.12
          result[i].position[0]-=dx*f; result[i].position[1]-=dy*f; result[i].position[2]-=dz*f
          result[j].position[0]+=dx*f; result[j].position[1]+=dy*f; result[j].position[2]+=dz*f
        }
      }
    }
  }
  return result
}

export function buildEdges(wines: Wine[]): WineEdge[] {
  const edges: WineEdge[] = []
  for (let i = 0; i < wines.length; i++)
    for (let j = i+1; j < wines.length; j++) {
      const similarity = computeSimilarity(wines[i], wines[j])
      edges.push({ source: wines[i].id, target: wines[j].id, weight: similarity/100, similarity })
    }
  return edges
}

export function getSimilar(wine: Wine, all: Wine[], count = 5) {
  return all.filter(w => w.id !== wine.id)
    .map(w => ({ wine: w, score: computeSimilarity(wine, w) }))
    .sort((a,b) => b.score - a.score).slice(0, count)
}

export function getDifferent(wine: Wine, all: Wine[], count = 3) {
  return all.filter(w => w.id !== wine.id)
    .map(w => ({ wine: w, score: computeSimilarity(wine, w) }))
    .sort((a,b) => a.score - b.score).slice(0, count)
}
