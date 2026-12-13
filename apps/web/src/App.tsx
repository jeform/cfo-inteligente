import { useState, type ReactNode } from 'react'
import './App.css'

type IconName =
  | 'grid'
  | 'bank'
  | 'chart'
  | 'wallet'
  | 'target'
  | 'calendar'
  | 'settings'
  | 'help'
  | 'bell'
  | 'search'
  | 'plus'
  | 'arrow'
  | 'dots'

function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const paths: Record<IconName, ReactNode> = {
    grid: <><rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/></>,
    bank: <><path d="M3 10h18M5 10v8m4-8v8m6-8v8m4-8v8M3 21h18M12 3l9 5H3l9-5Z"/></>,
    chart: <><path d="M3 3v18h18"/><path d="m7 16 4-5 4 3 5-7"/></>,
    wallet: <><path d="M20 7V5a2 2 0 0 0-2-2H5a3 3 0 0 0 0 6h15v10H5a3 3 0 0 1-3-3V6"/><path d="M16 13h4"/></>,
    target: <><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/></>,
    calendar: <><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/></>,
    settings: <><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1-1.8 1.8-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V20h-6v-.1a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1L4.2 17l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3v-4h.1a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.9L4.2 7 6 5.2l.1.1A1.7 1.7 0 0 0 8 5.6a1.7 1.7 0 0 0 1-1.5V4h6v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1L19.8 7l-.1.1a1.7 1.7 0 0 0-.3 1.9 1.7 1.7 0 0 0 1.5 1h.1v4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></>,
    help: <><circle cx="12" cy="12" r="9"/><path d="M9.7 9a2.4 2.4 0 1 1 3.4 2.2c-.8.4-1.1 1-1.1 1.8M12 17h.01"/></>,
    bell: <><path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9M10 21h4"/></>,
    search: <><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></>,
    plus: <path d="M12 5v14M5 12h14"/>,
    arrow: <path d="m9 18 6-6-6-6"/>,
    dots: <><circle cx="5" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1" fill="currentColor" stroke="none"/><circle cx="19" cy="12" r="1" fill="currentColor" stroke="none"/></>,
  }

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[name]}
    </svg>
  )
}

const transactions = [
  { name: 'Agro Verde Ltda.', detail: 'Recebimento', date: '12 Dez', value: '+ R$ 28.450', type: 'in', icon: 'AV' },
  { name: 'Nuvem Sistemas', detail: 'Software', date: '11 Dez', value: '- R$ 1.890', type: 'out', icon: 'NS' },
  { name: 'Rio Office', detail: 'Aluguel', date: '10 Dez', value: '- R$ 8.200', type: 'out', icon: 'RO' },
  { name: 'Mercado Central', detail: 'Pagamento', date: '09 Dez', value: '+ R$ 42.800', type: 'in', icon: 'MC' },
]

function App() {
  const [activeNav, setActiveNav] = useState('Visão geral')
  const [period, setPeriod] = useState('Este mês')
  const [showModal, setShowModal] = useState(false)

  const navItems: { label: string; icon: IconName }[] = [
    { label: 'Visão geral', icon: 'grid' },
    { label: 'Contas', icon: 'bank' },
    { label: 'Fluxo de caixa', icon: 'chart' },
    { label: 'Transações', icon: 'wallet' },
    { label: 'Orçamentos', icon: 'target' },
  ]

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-mark"><span>F</span></div>
          <span>Financeiro</span>
        </div>

        <nav className="main-nav" aria-label="Navegação principal">
          {navItems.map((item) => (
            <button key={item.label} className={activeNav === item.label ? 'active' : ''} onClick={() => setActiveNav(item.label)}>
              <Icon name={item.icon} />
              <span>{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button><Icon name="calendar" /><span>Planejamento</span></button>
          <button><Icon name="settings" /><span>Configurações</span></button>
          <button><Icon name="help" /><span>Ajuda</span></button>
          <div className="profile">
            <div className="avatar">JM</div>
            <div><strong>João Martins</strong><span>Administrador</span></div>
            <button className="icon-button" aria-label="Mais opções"><Icon name="dots" /></button>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">EMPRESA</p>
            <button className="company-button">Martins &amp; Filhos <span>⌄</span></button>
          </div>
          <div className="topbar-actions">
            <button className="icon-button" aria-label="Buscar"><Icon name="search" /></button>
            <button className="icon-button notification" aria-label="Notificações"><Icon name="bell" /><i /></button>
            <button className="new-button" onClick={() => setShowModal(true)}><Icon name="plus" size={18} /> Nova transação</button>
          </div>
        </header>

        <section className="dashboard">
          <div className="title-row">
            <div>
              <p className="eyebrow">VISÃO GERAL</p>
              <h1>Bom dia, João</h1>
            </div>
            <select value={period} onChange={(event) => setPeriod(event.target.value)} aria-label="Período">
              <option>Este mês</option>
              <option>Últimos 3 meses</option>
              <option>Este ano</option>
            </select>
          </div>

          <div className="metrics-grid">
            <article className="metric-card">
              <div className="metric-head"><span>Saldo total</span><button aria-label="Mais opções"><Icon name="dots" size={18} /></button></div>
              <strong>R$ 284.420,00</strong>
              <p className="positive">↑ 8,2% <span>vs. mês anterior</span></p>
            </article>
            <article className="metric-card">
              <div className="metric-head"><span>Receitas</span><button aria-label="Mais opções"><Icon name="dots" size={18} /></button></div>
              <strong>R$ 148.720,00</strong>
              <p className="positive">↑ 12,4% <span>vs. mês anterior</span></p>
            </article>
            <article className="metric-card">
              <div className="metric-head"><span>Despesas</span><button aria-label="Mais opções"><Icon name="dots" size={18} /></button></div>
              <strong>R$ 92.380,00</strong>
              <p className="negative">↓ 3,1% <span>vs. mês anterior</span></p>
            </article>
          </div>

          <div className="content-grid">
            <article className="panel cash-flow">
              <div className="panel-head">
                <div><p className="eyebrow">DEZEMBRO 2026</p><h2>Fluxo de caixa</h2></div>
                <div className="legend"><span><i className="income-dot" /> Receitas</span><span><i className="expense-dot" /> Despesas</span></div>
              </div>
              <div className="chart">
                <div className="axis"><span>150k</span><span>100k</span><span>50k</span><span>0</span></div>
                <div className="chart-area">
                  <div className="grid-lines"><i /><i /><i /><i /></div>
                  <svg viewBox="0 0 620 190" preserveAspectRatio="none" role="img" aria-label="Gráfico de fluxo de caixa">
                    <defs>
                      <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#1f6b54" stopOpacity=".15"/><stop offset="100%" stopColor="#1f6b54" stopOpacity="0"/></linearGradient>
                    </defs>
                    <path d="M0 146 C55 138 75 112 120 119 S195 92 240 98 S310 58 365 70 S430 42 480 55 S550 28 620 38 L620 190 L0 190Z" fill="url(#incomeFill)"/>
                    <path d="M0 146 C55 138 75 112 120 119 S195 92 240 98 S310 58 365 70 S430 42 480 55 S550 28 620 38" fill="none" stroke="#1f6b54" strokeWidth="3"/>
                    <path d="M0 165 C70 158 90 150 145 156 S220 138 270 142 S340 125 390 132 S470 118 520 126 S580 112 620 116" fill="none" stroke="#d39b62" strokeWidth="2.5"/>
                  </svg>
                  <div className="months"><span>1 Dez</span><span>5 Dez</span><span>10 Dez</span><span>15 Dez</span><span>20 Dez</span><span>25 Dez</span><span>30 Dez</span></div>
                </div>
              </div>
            </article>

            <article className="panel health">
              <div className="panel-head"><div><p className="eyebrow">INDICADOR</p><h2>Saúde financeira</h2></div></div>
              <div className="score"><div className="score-ring"><div><strong>82</strong><span>Ótima</span></div></div></div>
              <div className="health-stats">
                <div><span>Liquidez</span><strong>3.2x</strong></div>
                <div><span>Margem</span><strong>31%</strong></div>
                <div><span>Endividamento</span><strong>18%</strong></div>
              </div>
            </article>
          </div>

          <article className="panel transactions-panel">
            <div className="panel-head">
              <div><p className="eyebrow">MOVIMENTAÇÕES</p><h2>Transações recentes</h2></div>
              <button className="text-button">Ver todas <Icon name="arrow" size={16} /></button>
            </div>
            <div className="transactions">
              {transactions.map((transaction) => (
                <div className="transaction" key={transaction.name}>
                  <div className="transaction-info"><div className="transaction-icon">{transaction.icon}</div><div><strong>{transaction.name}</strong><span>{transaction.detail}</span></div></div>
                  <span className="transaction-date">{transaction.date}</span>
                  <strong className={transaction.type === 'in' ? 'transaction-value in' : 'transaction-value'}>{transaction.value}</strong>
                  <button className="icon-button" aria-label={`Opções para ${transaction.name}`}><Icon name="dots" size={18} /></button>
                </div>
              ))}
            </div>
          </article>
        </section>
      </main>

      {showModal && (
        <div className="modal-backdrop" role="presentation" onMouseDown={() => setShowModal(false)}>
          <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title" onMouseDown={(event) => event.stopPropagation()}>
            <div className="modal-head"><div><p className="eyebrow">NOVO REGISTRO</p><h2 id="modal-title">Nova transação</h2></div><button className="icon-button" onClick={() => setShowModal(false)} aria-label="Fechar">×</button></div>
            <label>Descrição<input placeholder="Ex.: Venda de produtos" /></label>
            <div className="modal-row"><label>Tipo<select><option>Receita</option><option>Despesa</option></select></label><label>Valor<input placeholder="R$ 0,00" /></label></div>
            <button className="new-button modal-submit" onClick={() => setShowModal(false)}>Adicionar transação</button>
          </div>
        </div>
      )}
    </div>
  )
}

export default App
