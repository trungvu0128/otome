export default function HowToBuy({ token }) {
  const steps = [
    {
      num: '1',
      emoji: '📱',
      title: 'Get a Wallet',
      text: (
        <>
          Download <a href="https://phantom.app/" target="_blank" rel="noopener noreferrer">Phantom Wallet</a> or{' '}
          <a href="https://solflare.com/" target="_blank" rel="noopener noreferrer">Solflare</a> on your 
          phone or browser. It's free and takes 30 seconds!
        </>
      ),
      sticker: '👛',
    },
    {
      num: '2',
      emoji: '☀️',
      title: 'Get Some SOL',
      text: (
        <>
          Buy SOL on an exchange like Coinbase or Binance and send it to your wallet. 
          You'll need SOL to swap for $Otome.
        </>
      ),
      sticker: '💰',
    },
    {
      num: '3',
      emoji: '🐵',
      title: 'Swap for $Otome',
      text: (
        <>
          Go to{' '}
          <a
            href={`https://dexscreener.com/solana/${token.pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            DexScreener
          </a>{' '}
          or Jupiter, paste the CA, and swap your SOL for $Otome! Welcome to the family!
        </>
      ),
      sticker: '🧸',
    },
  ];

  return (
    <section className="htb" id="howtobuy">
      {/* Floating stickers */}
      <span className="sticker sticker--float" style={{ top: '10%', left: '4%' }}>🛒</span>
      <span className="sticker sticker--spin" style={{ top: '5%', right: '6%', animationDelay: '0.5s' }}>💫</span>
      <span className="sticker sticker--swing" style={{ bottom: '10%', right: '3%', animationDelay: '1s' }}>🎉</span>
      <span className="sticker sticker--shake" style={{ bottom: '15%', left: '5%', animationDelay: '1.5s' }}>🐒</span>

      <h2 className="htb__title animate-in">
        🛒 How to Buy <span className="coin-name">$Otome</span>
      </h2>
      <p className="htb__subtitle animate-in delay-1">
        Join Otome's family in 3 simple steps 🐵
      </p>

      <div className="htb__grid">
        {steps.map((step, i) => (
          <div key={i} className={`htb__card animate-in delay-${i + 1}`}>
            <div className="htb__card-sticker">{step.sticker}</div>
            <div className="htb__step-num">
              <span className="htb__step-emoji">{step.emoji}</span>
              {step.num}
            </div>
            <h3 className="htb__card-title">{step.title}</h3>
            <p className="htb__card-text">{step.text}</p>
          </div>
        ))}
      </div>

      <div className="htb__cta animate-in delay-4">
        <a
          href={`https://dexscreener.com/solana/${token.pairAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary btn-glow btn-lg"
        >
          🚀 Buy <span className="coin-name">$Otome</span> Now
        </a>
      </div>
    </section>
  );
}
