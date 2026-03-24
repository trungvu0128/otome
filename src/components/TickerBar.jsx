export default function TickerBar({ token }) {
  const items = [
    { label: `🐵 $${token.symbol}`, value: `$${token.price}` },
    { label: '📊 MCap', value: `$${token.mcap}` },
    { label: '🔥 24h Vol', value: `$${token.volume}` },
    { label: '💧 Liquidity', value: `$${token.liquidity}` },
    { label: '📈 24h', value: token.priceChange24h, isChange: true },
    { label: `🐵 $${token.symbol}`, value: `$${token.price}` },
    { label: '📊 MCap', value: `$${token.mcap}` },
    { label: '🔥 24h Vol', value: `$${token.volume}` },
    { label: '💧 Liquidity', value: `$${token.liquidity}` },
    { label: '📈 24h', value: token.priceChange24h, isChange: true },
    { label: `🐵 $${token.symbol}`, value: `$${token.price}` },
    { label: '📊 MCap', value: `$${token.mcap}` },
    { label: '🔥 24h Vol', value: `$${token.volume}` },
    { label: '💧 Liquidity', value: `$${token.liquidity}` },
    { label: '📈 24h', value: token.priceChange24h, isChange: true },
  ];

  return (
    <div className="ticker-bar">
      <div className="ticker-bar__track">
        {items.map((item, i) => (
          <span key={i} className="ticker-bar__item">
            {item.label}{' '}
            <span className={item.isChange ? (token.priceChange24h?.startsWith('-') ? 'red' : 'green') : ''}>
              {item.value}
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
