const bars = [34, 52, 40, 66, 58, 30, 74, 62, 88, 70, 96, 118]

const trades = [
  { sym: 'WINZ26', side: 'Compra · 2 contratos', ok: true, reviewed: true },
  { sym: 'WDOF27', side: 'Venda · 1 contrato', ok: false, reviewed: true },
  { sym: 'PETR4', side: 'Compra · 300 ações', ok: true, reviewed: true },
  { sym: 'BTCUSDT', side: 'Compra · 0,02 BTC', ok: true, reviewed: false },
]

const steps = [
  { n: '01', t: 'Estude o método', d: 'Aulas em módulos, com materiais e progresso salvo.' },
  { n: '02', t: 'Registre suas operações', d: 'Lance uma por uma ou importe várias e revise antes de salvar.' },
  { n: '03', t: 'Receba a revisão', d: 'O mentor comenta cada trade e responde suas dúvidas.' },
]

export function HowItWorks() {
  return (
    <section id="como-funciona" className="sec">
      <div className="wrap g-two">
        <div className="app-frame" role="img" aria-label="Tela de operações da plataforma">
          <div className="app-bar">
            <i />
            <i />
            <i />
            <span>Minhas operações · dezembro</span>
          </div>
          <div className="app-body">
            <div className="kpis">
              <div className="kpi">
                <div>Execuções aprovadas</div>
                <div className="num h lime">29 de 34</div>
              </div>
              <div className="kpi">
                <div>Risco por trade</div>
                <div className="num h">0,8%</div>
              </div>
              <div className="kpi">
                <div>Revisadas</div>
                <div className="num h">31 de 34</div>
              </div>
            </div>
            <div className="bars">
              {bars.map((h, i) => (
                <span
                  key={i}
                  style={{
                    height: h,
                    background: i === 11 ? 'var(--lime)' : i === 10 ? 'rgba(166,255,0,.4)' : 'var(--raised)',
                  }}
                />
              ))}
            </div>
            <div className="stack">
              {trades.map((t) => {
                const color = t.ok ? 'var(--lime)' : 'var(--warn)'
                return (
                  <div key={t.sym} className="trade">
                    <i style={{ background: color }} />
                    <span className="trade-sym">{t.sym}</span>
                    <span className="trade-side">{t.side}</span>
                    <span className="trade-rev" style={{ color: t.reviewed ? 'var(--lime)' : 'var(--muted)' }}>
                      {t.reviewed ? 'Revisada' : 'Aguardando mentor'}
                    </span>
                    <span className="trade-res num" style={{ color }}>
                      {t.ok ? 'Execução aprovada' : 'Execução a ajustar'}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>
        </div>

        <div className="how-copy">
          <span className="eb">Como funciona</span>
          <h2 className="h h2">
            Do estudo à revisão, <span className="lime">no mesmo lugar</span>
          </h2>
          <p className="lead">
            Você aprende o método, aplica no mercado e mostra o que fez. O mentor vê seus números reais e diz o que
            ajustar.
          </p>
          <ol className="steps">
            {steps.map((s) => (
              <li key={s.n} className="card">
                <span className="h num step-n">{s.n}</span>
                <div>
                  <strong>{s.t}</strong>
                  <p>{s.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
