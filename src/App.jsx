import { useState, useEffect, useRef, useCallback } from 'react';
import TickerBar from './components/TickerBar';
import Header from './components/Header';
import Hero from './components/Hero';
import MarqueeDivider from './components/MarqueeDivider';
import Tokenomics from './components/Tokenomics';
import Lore from './components/Lore';
import Gallery from './components/Gallery';
import Chart from './components/Chart';
import HowToBuy from './components/HowToBuy';
import Footer from './components/Footer';
import './index.css';

/* ═══════════════════════════════════════════════════════════════
   DEFAULTS & HELPERS
   ═══════════════════════════════════════════════════════════════ */
const DEFAULTS = {
  name: 'オトメ',
  symbol: 'Otome',
  ca: 'EYuV7N6i5TEd1zxk1dygkx4wjaAKWEUix9QGii3v53pP',
  price: '0.00001414',
  mcap: '14.15K',
  volume: '8.70K',
  liquidity: '10.50K',
  buys24h: '116',
  sells24h: '78',
  totalTxns24h: '194',
  priceChange24h: '+79.6%',
  pairAddress: '5sD4PFPxUKHLaz2DunrhMoUjahDnAnENUMW921Vy6meF',
  twitter: 'https://x.com/i/communities/2033680595465781389',
  telegram: '',
  website: 'https://www.city.ichikawa.lg.jp/site/zoo/2880.html',
};

function formatNum(n, decimals = 2) {
  if (n >= 1e9) return `${(n / 1e9).toFixed(decimals)}B`;
  if (n >= 1e6) return `${(n / 1e6).toFixed(decimals)}M`;
  if (n >= 1e3) return `${(n / 1e3).toFixed(decimals)}K`;
  return n.toLocaleString();
}

/* ═══════════════════════════════════════════════════════════════
   LIVE TOKEN DATA HOOK
   ═══════════════════════════════════════════════════════════════ */
function useLiveToken() {
  const [token, setToken] = useState(DEFAULTS);

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(
          `https://api.dexscreener.com/latest/dex/tokens/${DEFAULTS.ca}`
        );
        const data = await res.json();
        const pair = data?.pairs?.[0];
        if (!pair) return;

        const txns = pair.txns?.h24 || {};
        const buys = txns.buys || 0;
        const sells = txns.sells || 0;
        const priceChange = pair.priceChange?.h24 ?? 0;
        const sign = priceChange >= 0 ? '+' : '';

        // Extract socials
        let twitter = '';
        let telegram = '';
        let website = '';
        if (pair.info?.socials) {
          pair.info.socials.forEach((s) => {
            if (s.type === 'twitter') twitter = s.url;
            if (s.type === 'telegram') telegram = s.url;
          });
        }
        if (pair.info?.websites?.[0]) {
          website = pair.info.websites[0].url;
        }

        setToken({
          ...DEFAULTS,
          price: pair.priceUsd || DEFAULTS.price,
          volume: formatNum(pair.volume?.h24 || 0),
          mcap: formatNum(pair.fdv || pair.marketCap || 0),
          liquidity: formatNum(pair.liquidity?.usd || 0),
          buys24h: buys.toLocaleString(),
          sells24h: sells.toLocaleString(),
          totalTxns24h: (buys + sells).toLocaleString(),
          priceChange24h: `${sign}${priceChange.toFixed(1)}%`,
          pairAddress: pair.pairAddress || DEFAULTS.pairAddress,
          twitter: twitter || DEFAULTS.twitter,
          telegram: telegram || DEFAULTS.telegram,
          website: website || DEFAULTS.website,
        });
      } catch (err) {
        console.warn('DexScreener fetch failed, using defaults:', err);
      }
    }
    fetchData();
  }, []);

  return token;
}

/* ═══════════════════════════════════════════════════════════════
   PARTICLE CANVAS HOOK  (floating paper confetti particles)
   ═══════════════════════════════════════════════════════════════ */
function useParticles(canvasRef) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let animId;
    let particles = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    // Create paper-craft particles
    const colors = ['#D4A843', '#5A8C3C', '#E74C3C', '#F0D68A', '#7BB356', '#FF7B6B'];
    const shapes = ['circle', 'square', 'triangle'];

    for (let i = 0; i < 35; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 4 + 2,
        speedX: (Math.random() - 0.5) * 0.3,
        speedY: (Math.random() - 0.5) * 0.3,
        color: colors[Math.floor(Math.random() * colors.length)],
        shape: shapes[Math.floor(Math.random() * shapes.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.02,
        opacity: Math.random() * 0.15 + 0.05,
      });
    }

    function drawParticle(p) {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;
      ctx.fillStyle = p.color;

      if (p.shape === 'circle') {
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else if (p.shape === 'square') {
        ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 2);
      } else {
        ctx.beginPath();
        ctx.moveTo(0, -p.size);
        ctx.lineTo(p.size, p.size);
        ctx.lineTo(-p.size, p.size);
        ctx.closePath();
        ctx.fill();
      }

      ctx.restore();
    }

    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.speedX;
        p.y += p.speedY;
        p.rotation += p.rotSpeed;

        if (p.x < -20) p.x = canvas.width + 20;
        if (p.x > canvas.width + 20) p.x = -20;
        if (p.y < -20) p.y = canvas.height + 20;
        if (p.y > canvas.height + 20) p.y = -20;

        drawParticle(p);
      });
      animId = requestAnimationFrame(animate);
    }
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [canvasRef]);
}

/* ═══════════════════════════════════════════════════════════════
   SCROLL ANIMATIONS HOOK
   ═══════════════════════════════════════════════════════════════ */
function useScrollAnimations() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    );

    document.querySelectorAll('.animate-in').forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}

/* ═══════════════════════════════════════════════════════════════
   CONFETTI HELPER
   ═══════════════════════════════════════════════════════════════ */
function spawnConfetti() {
  const container = document.createElement('div');
  container.className = 'confetti-container';
  document.body.appendChild(container);

  const colors = ['#D4A843', '#5A8C3C', '#E74C3C', '#F0D68A', '#FF7B6B', '#7BB356'];
  for (let i = 0; i < 40; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.top = `${Math.random() * 20 - 10}%`;
    piece.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDelay = `${Math.random() * 0.5}s`;
    piece.style.width = `${Math.random() * 8 + 6}px`;
    piece.style.height = `${Math.random() * 8 + 6}px`;
    piece.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    container.appendChild(piece);
  }

  setTimeout(() => container.remove(), 2500);
}

/* ═══════════════════════════════════════════════════════════════
   MAIN APP
   ═══════════════════════════════════════════════════════════════ */
export default function App() {
  const canvasRef = useRef(null);
  const token = useLiveToken();
  useParticles(canvasRef);
  useScrollAnimations();

  const handleCopy = useCallback(() => {
    spawnConfetti();
  }, []);

  return (
    <>
      {/* Wrapping paper texture overlay */}
      <div className="wrap-texture-overlay" />

      {/* Grain overlay */}
      <div className="overlay-grain">
        <svg xmlns="http://www.w3.org/2000/svg">
          <filter id="grain">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="4" stitchTiles="stitch" />
          </filter>
          <rect width="100%" height="100%" filter="url(#grain)" />
        </svg>
      </div>

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="particles-canvas" />

      {/* Sticky header */}
      <div className="sticky-header-wrap">
        <TickerBar token={token} />
        <Header token={token} />
      </div>

      {/* Sections */}
      <Hero token={token} onCopy={handleCopy} />
      <MarqueeDivider />
      <Tokenomics token={token} />
      <MarqueeDivider />
      <Lore token={token} />
      <MarqueeDivider />
      <Gallery />
      <MarqueeDivider />
      <Chart token={token} />
      <MarqueeDivider />
      <HowToBuy token={token} />
      <MarqueeDivider />
      <Footer token={token} />
    </>
  );
}
