export default function MarqueeDivider() {
  const items = [
    { text: '🐵 OTOME', cls: 'marquee--gold' },
    { text: '🔥 $OTOME', cls: 'marquee--gold' },
    { text: '☀️ SOLANA', cls: 'marquee--blue' },
    { text: '🧸 RILAKKA FOREVER', cls: 'marquee--green' },
    { text: '👵 GRANDMA MONKEY', cls: 'marquee--green' },
    { text: '💰 BUY NOW', cls: 'marquee--red' },
    { text: '🏛️ ICHIKAWA ZOO', cls: '' },
    { text: '🌸 SINCE 2008', cls: 'marquee--green' },
    { text: '🚀 CTO\'D WITH LOVE', cls: 'marquee--red' },
    { text: '👶 4 KIDS 4 GRANDKIDS', cls: '' },
    { text: '❤️ OTOME LIVES ON', cls: 'marquee--gold' },
    { text: '💎 DIAMOND PAWS', cls: 'marquee--blue' },
  ];

  // Duplicate for seamless loop
  const allItems = [...items, ...items];

  return (
    <div className="marquee-divider">
      <div className="marquee-divider__track">
        {allItems.map((item, i) => (
          <span key={i} className={`marquee-divider__item ${item.cls}`}>{item.text}</span>
        ))}
      </div>
    </div>
  );
}
