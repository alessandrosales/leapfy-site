/** Gráfico de exemplo do post sobre stop: WINZ26 em 5 minutos, com entrada, stop e alvo. */

// [centro x, topo do pavio, base do pavio, topo do corpo, altura do corpo, alta]
const candles: [number, number, number, number, number, boolean][] = [
  [36, 113, 139, 120, 12, false],
  [61, 125, 155, 132, 16, false],
  [86, 141, 171, 148, 16, false],
  [111, 149, 171, 156, 8, true],
  [136, 149, 183, 156, 20, false],
  [161, 169, 203, 176, 20, false],
  [186, 177, 203, 184, 12, true],
  [211, 177, 211, 184, 20, false],
  [236, 197, 227, 204, 16, false],
  [261, 201, 227, 208, 12, true],
  [286, 201, 228, 208, 16, false],
  [311, 205, 231, 212, 12, true],
  [336, 189, 219, 196, 16, true],
  [361, 189, 207, 196, 4, false],
  [386, 181, 207, 188, 12, true],
  [411, 181, 201, 188, 6, false],
  [436, 183, 201, 190, 4, true],
  [461, 169, 197, 176, 14, true],
  [486, 157, 183, 164, 12, true],
  [511, 157, 175, 164, 4, false],
  [536, 141, 175, 148, 20, true],
  [561, 125, 155, 132, 16, true],
]

const LIME = '#A6FF00'
const RED = '#F87171'

export function StopChart() {
  return (
    <div className="box box-chart">
      <div className="chart-top">
        <span className="h">WINZ26 · 5 minutos</span>
        <span className="legend">
          <span>
            <i style={{ background: 'var(--lime)' }} />
            Alvo
          </span>
          <span>
            <i style={{ background: '#fff' }} />
            Entrada
          </span>
          <span>
            <i style={{ background: 'var(--bad)' }} />
            Stop
          </span>
        </span>
      </div>
      <svg
        viewBox="0 0 760 300"
        role="img"
        aria-label="Gráfico de candles com compra em 125.000, stop em 124.850 abaixo do fundo do pullback e alvo em 125.300"
      >
        <g stroke="rgba(255,255,255,.05)">
          {[40, 100, 160, 220, 280].map((y) => (
            <line key={y} x1="0" x2="760" y1={y} y2={y} />
          ))}
        </g>
        <rect x="461" y="60" width="139" height="120" fill="rgba(166,255,0,.08)" />
        <rect x="461" y="180" width="139" height="60" fill="rgba(248,113,113,.1)" />
        <rect
          x="268"
          y="214"
          width="36"
          height="20"
          rx="4"
          fill="none"
          stroke="rgba(255,255,255,.35)"
          strokeDasharray="3 3"
        />
        <line x1="20" x2="600" y1="60" y2="60" stroke={LIME} strokeWidth="2" />
        <line x1="20" x2="600" y1="180" y2="180" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 5" opacity=".8" />
        <line x1="20" x2="600" y1="240" y2="240" stroke={RED} strokeWidth="2" />
        <g>
          {candles.map(([x, wt, wb, by, bh, up]) => {
            const c = up ? LIME : RED
            return (
              <g key={x}>
                <line x1={x} x2={x} y1={wt} y2={wb} stroke={c} strokeWidth="1.5" opacity=".8" />
                <rect x={x - 6} y={by} width="12" height={bh} rx="1.5" fill={c} />
              </g>
            )
          })}
        </g>
        <circle cx="461" cy="180" r="6" fill="#0B0B0B" stroke="#FFFFFF" strokeWidth="2" />
        <g fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600">
          <rect x="612" y="47" width="138" height="26" rx="6" fill={LIME} />
          <text x="622" y="65" fill="#0B0B0B">
            Alvo 125.300
          </text>
          <rect x="612" y="167" width="138" height="26" rx="6" fill="#FFFFFF" />
          <text x="622" y="185" fill="#0B0B0B">
            Entrada 125.000
          </text>
          <rect x="612" y="227" width="138" height="26" rx="6" fill={RED} />
          <text x="622" y="245" fill="#0B0B0B">
            Stop 124.850
          </text>
          <text x="530" y="125" fill={LIME} textAnchor="middle">
            +300 pts
          </text>
          <text x="530" y="215" fill={RED} textAnchor="middle">
            −150 pts
          </text>
          <text x="290" y="268" fill="rgba(255,255,255,.6)" textAnchor="middle" fontWeight="500" fontSize="12">
            fundo do pullback
          </text>
        </g>
      </svg>
    </div>
  )
}
