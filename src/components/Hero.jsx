import { useState } from 'react';
import logoImg from '../assets/logo.png';
import bannerImg from '../assets/banner.png';

export default function Hero({ token, onCopy }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(token.ca);
    setCopied(true);
    onCopy();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="hero" id="hero">
      {/* Background banner */}
      <div
        className="hero__bg-banner"
        style={{ backgroundImage: `url(${bannerImg})` }}
      />

      {/* Floating stickers & decorations */}
      <span className="sticker sticker--float" style={{ top: '8%', left: '3%', animationDelay: '0s' }}>🌸</span>
      <span className="sticker sticker--spin" style={{ top: '15%', left: '8%', animationDelay: '0.3s', fontSize: '1.4rem' }}>✨</span>
      <span className="sticker sticker--swing" style={{ top: '60%', left: '2%', animationDelay: '1s', fontSize: '1.8rem' }}>🍄</span>
      <span className="sticker sticker--float" style={{ top: '20%', right: '3%', animationDelay: '2s', fontSize: '2rem' }}>🌿</span>
      <span className="sticker sticker--shake" style={{ bottom: '12%', right: '6%', animationDelay: '0.5s' }}>🐞</span>
      <span className="sticker sticker--drift" style={{ top: '40%', right: '2%', animationDelay: '1.5s', fontSize: '1.5rem' }}>🧸</span>
      <span className="sticker sticker--float" style={{ bottom: '5%', left: '15%', animationDelay: '2.5s', fontSize: '1.3rem' }}>🎀</span>
      <span className="sticker sticker--spin" style={{ top: '5%', right: '12%', animationDelay: '0.8s', fontSize: '1.6rem' }}>🌺</span>
      <span className="sticker sticker--swing" style={{ bottom: '25%', left: '5%', animationDelay: '1.2s', fontSize: '2.2rem' }}>☁️</span>

      {/* Paper craft corner folds */}
      <div className="hero__corner-fold hero__corner-fold--tl" />
      <div className="hero__corner-fold hero__corner-fold--br" />

      {/* Content */}
      <div className="hero__content animate-in">
        <div className="hero__badge">
          🔥 TRENDING ON SOLANA
        </div>

        <div className="hero__title-wrap">
          <h1 className="hero__title">
            <span className="hero__title-line hero__title-reveal" style={{ animationDelay: '0.2s' }}>Meet</span>
            <span className="hero__title-accent hero__title-reveal-name">
              <span className="hero__char" style={{ animationDelay: '0.6s' }}>オ</span>
              <span className="hero__char" style={{ animationDelay: '0.75s' }}>ト</span>
              <span className="hero__char" style={{ animationDelay: '0.9s' }}>メ</span>
            </span>
            <span className="hero__title-ticker hero__title-reveal" style={{ animationDelay: '1.2s' }}>
              <span className="coin-name">$Otome</span>
            </span>
          </h1>
          <div className="hero__title-sticker">🧸</div>
        </div>

        <p className="hero__subtitle">
          The viral snow monkey of Ichikawa Zoo. From abandoned baby with a plushie 
          to beloved grandma of the blockchain. 🐵✨
        </p>

        <div className="hero__stats-pills">
          <span className="hero__stat-pill">
            🏛️ Since 2008
          </span>
          <span className="hero__stat-pill hero__stat-pill--accent">
            👵 18 Years Old
          </span>
          <span className="hero__stat-pill hero__stat-pill--green">
            👶 4 Kids · 4 Grandkids
          </span>
        </div>

        <div className="hero__buttons">
          <a
            href={`https://dexscreener.com/solana/${token.pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary btn-glow"
          >
            🛒 Buy <span className="coin-name">$Otome</span>
          </a>
          <a href="#chart" className="btn-secondary">
            📊 View Chart
          </a>
          <a href="#lore" className="btn-secondary">
            📖 Read Her Story
          </a>
        </div>

        <div className="ca-bar" onClick={handleCopy} title="Click to copy contract address">
          <span className="ca-bar__label">CA:</span>
          <span className="ca-bar__address">{token.ca}</span>
          <span className="ca-bar__copy-icon">📋</span>
          <div className={`ca-bar__feedback ${copied ? 'show' : ''}`}>
            🎉 Copied! Let's GO!
          </div>
        </div>
      </div>

      {/* Mascot */}
      <div className="hero__mascot-wrap animate-in delay-2">
        <div className="hero__mascot-frame">
          <img src={logoImg} alt="Otome mascot — baby macaque with Rilakka plushie" className="hero__mascot-img" />
          <div className="hero__mascot-sticker">✅ CTO'D</div>
        </div>
        <div className="hero__mascot-caption">
          Baby Otome with her beloved Rilakka 🧸
        </div>
      </div>
    </section>
  );
}
