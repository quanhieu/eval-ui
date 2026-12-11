import { EvaTopoMap } from "@/components/evangelion/topo-map"

// Real-world elevation tiles
<EvaTopoMap
  surface={{ type: "geo", lat: 27.9881, lng: 86.925, radiusKm: 14 }}
/>

// Multi-tile grid
<EvaTopoMap
  surface={{
    type: "tiles",
    tiles: [
      [{ z: 11, x: 1517, y: 856 }, { z: 11, x: 1518, y: 856 }],
      [{ z: 11, x: 1517, y: 857 }, { z: 11, x: 1518, y: 857 }],
    ],
  }}
/>

// Procedural terrain
<EvaTopoMap
  surface={{
    type: "custom",
    seed: 3,
    radiusKm: 10,
    range: [0, 1850],
    features: [
      { kind: "caldera", x: 0, z: 0, height: 1180, radius: 0.46 },
      { kind: "peak", x: 0.6, z: -0.2, height: 1460, radius: 0.38 },
    ],
  }}
/>

// 2D matrix or flat surface
<EvaTopoMap surface={{ type: "custom", data: matrix2d, range: [0, 420] }} step={20} unit="MS" />
<EvaTopoMap surface="flat" header={false} />