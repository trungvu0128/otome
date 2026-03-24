export default function Tokenomics({ token }) {
  const cards = [
    {
      label: 'Current Price',
      value: `$${token.price}`,
      badge: token.priceChange24h,
      wide: true,
      color: '#E74C3C',
      emoji: '💰',
    },
    {
      label: 'Market Cap',
      value: `$${token.mcap}`,
      color: '#D4A843',
      emoji: '📊',
    },
    {
      label: '24H Volume',
      value: `$${token.volume}`,
      color: '#5A8C3C',
      emoji: '🔥',
    },
    {
      label: 'Liquidity',
      value: `$${token.liquidity}`,
      color: '#4A90D9',
      emoji: '💧',
    },
    {
      label: '24H Transactions',
      value: token.totalTxns24h,
      color: '#9B59B6',
      emoji: '⚡',
    },
    {
      label: 'Buys / Sells (24h)',
      value: `${token.buys24h} / ${token.sells24h}`,
      color: '#E67E22',
      emoji: '📈',
    },
    {
      label: 'Chain',
      value: 'SOLANA',
      color: '#1ABC9C',
      emoji: '☀️',
    },
    {
      label: 'Total Supply',
      value: '1B',
      color: '#D4A843',
      emoji: '🐵',
    },
  ];

  return (
    <section className="tokenomics" id="tokenomics">
      {/* Floating stickers */}
      <span className="sticker sticker--float" style={{ top: '5%', right: '5%', animationDelay: '0s' }}>📊</span>
      <span className="sticker sticker--spin" style={{ bottom: '8%', left: '3%', animationDelay: '0.7s' }}>💎</span>
      <span className="sticker sticker--shake" style={{ top: '15%', left: '5%', animationDelay: '1.2s' }}>🚀</span>
      <span className="sticker sticker--drift" style={{ bottom: '15%', right: '3%', animationDelay: '1.8s' }}>🐵</span>

      <h2 className="tokenomics__title animate-in">
        📊 Tokenomics
      </h2>
      <p className="tokenomics__subtitle animate-in delay-1">
        Live data from DexScreener · Updates every page load 🔄
      </p>

      <div className="tokenomics__grid">
        {cards.map((card, i) => (
          <div
            key={i}
            className={`tokenomics-card animate-in delay-${(i % 4) + 1} ${card.wide ? 'tokenomics-card--wide' : ''}`}
            style={{ '--card-color': card.color }}
          >
            <div className="tokenomics-card__emoji">{card.emoji}</div>
            <div className="tokenomics-card__label">{card.label}</div>
            <div className="tokenomics-card__value">
              {card.value}
              {card.badge && (
                <span className={`tokenomics-badge ${card.badge.startsWith('-') ? 'negative' : ''}`}>
                  {card.badge}
                </span>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
