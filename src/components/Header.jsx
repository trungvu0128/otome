import { useState } from 'react';
import logoImg from '../assets/logo.png';

export default function Header({ token }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: 'Tokenomics', href: '#tokenomics' },
    { label: 'Lore', href: '#lore' },
    { label: 'Gallery', href: '#gallery' },
    { label: 'Chart', href: '#chart' },
    { label: 'How to Buy', href: '#howtobuy' },
  ];

  return (
    <>
      <header className="header" id="header">
        <a href="#" className="header__logo">
          <img src={logoImg} alt="Otome logo" className="header__logo-img" />
          <div>
            <div className="header__logo-text">オトメ</div>
            <div className="header__logo-symbol">${token.symbol}</div>
          </div>
        </a>

        <nav className="header__nav">
          {links.map((link) => (
            <a key={link.href} href={link.href} className="header__nav-link">
              {link.label}
            </a>
          ))}
          <a
            href={`https://dexscreener.com/solana/${token.pairAddress}`}
            target="_blank"
            rel="noopener noreferrer"
            className="header__buy-btn"
          >
            🛒 Buy Now
          </a>
        </nav>

        <button
          className="header__hamburger"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
      </header>

      <div className={`mobile-menu ${menuOpen ? 'open' : ''}`}>
        <button className="mobile-menu__close" onClick={() => setMenuOpen(false)}>
          ✕
        </button>
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="mobile-menu__link"
            onClick={() => setMenuOpen(false)}
          >
            {link.label}
          </a>
        ))}
        <a
          href={`https://dexscreener.com/solana/${token.pairAddress}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mobile-menu__link"
          onClick={() => setMenuOpen(false)}
        >
          🛒 Buy Now
        </a>
      </div>
    </>
  );
}
