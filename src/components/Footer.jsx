import logoImg from '../assets/logo.png';

export default function Footer({ token }) {
  const socials = [
    ...(token.twitter ? [{ label: '𝕏 Twitter Community', url: token.twitter, emoji: '🐦' }] : []),
    ...(token.telegram ? [{ label: '✈️ Telegram', url: token.telegram, emoji: '💬' }] : []),
    ...(token.website ? [{ label: '🏛️ Ichikawa Zoo', url: token.website, emoji: '🐵' }] : []),
    {
      label: '📊 DexScreener',
      url: `https://dexscreener.com/solana/${token.pairAddress}`,
      emoji: '📈',
    },
  ];

  return (
    <footer className="footer" id="footer">
      <div className="footer__paper-edge" />
      
      <div className="footer__logo animate-in">
        <img src={logoImg} alt="Otome" className="footer__logo-img" />
        <div>
          <span className="footer__logo-text">オトメ</span>
          <span className="footer__logo-sub"><span className="coin-name--light">$Otome</span> · Since 2008 🧸</span>
        </div>
      </div>

      <p className="footer__tagline animate-in delay-1">
        From abandoned baby to blockchain grandma. Otome's story lives on. 🐵💚
      </p>

      <div className="footer__socials animate-in delay-2">
        {socials.map((social, i) => (
          <a
            key={i}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="footer__social-link"
          >
            {social.label}
          </a>
        ))}
      </div>

      <div className="footer__ca animate-in delay-3">
        CA: {token.ca}
      </div>

      <div className="footer__stickers">
        <span>🐵</span>
        <span>🧸</span>
        <span>🌸</span>
        <span>💕</span>
        <span>🍄</span>
      </div>

      <p className="footer__disclaimer">
        <span className="coin-name--light">$Otome</span> is a meme coin with no intrinsic value or expectation of financial return.
        This is not financial advice. DYOR. CTO'd with love. 🐵
      </p>
    </footer>
  );
}
