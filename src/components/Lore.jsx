import loreImg from '../assets/lore.png';

export default function Lore({ token }) {
  return (
    <section className="lore" id="lore">
      {/* Floating stickers */}
      <span className="sticker sticker--float" style={{ top: '5%', left: '3%', animationDelay: '0s' }}>🧸</span>
      <span className="sticker sticker--spin" style={{ top: '15%', right: '5%', animationDelay: '0.5s' }}>🌸</span>
      <span className="sticker sticker--swing" style={{ bottom: '10%', left: '6%', animationDelay: '1s' }}>🐒</span>
      <span className="sticker sticker--float" style={{ bottom: '20%', right: '4%', animationDelay: '1.5s' }}>💕</span>
      <span className="sticker sticker--shake" style={{ top: '40%', left: '1%', animationDelay: '2s' }}>🎀</span>

      <div className="lore__banner animate-in">
        <div className="lore__banner-pill">
          🐵 The True Story of Otome 🧸
        </div>
      </div>

      <div className="lore__content">
        <div className="lore__image-frame animate-in delay-1">
          <img src={loreImg} alt="Otome at 18 years old with young Punch" className="lore__image" />
          <div className="lore__image-caption">
            📸 Otome (18) with a young Punch at Ichikawa Zoo
          </div>
        </div>

        <div className="lore__notepad animate-in delay-2">
          <div className="lore__notepad-tab">LORE.TXT</div>
          <div className="lore__notepad-stamp">❤️ TRUE STORY</div>

          <h3 className="lore__heading">🐵 From Abandoned Baby to Beloved Grandma</h3>
          <p className="lore__subheading">"She came in young, scared, abandoned — with nothing but a plushie."</p>

          <p className="lore__text">
            In <span className="lore__highlight-gold">2008</span>, a tiny Japanese macaque arrived at{' '}
            <span className="lore__highlight-green">Ichikawa Zoo</span> — the exact same zoo where{' '}
            <span className="lore__highlight-gold">Punch</span> would later grow up. She was young, 
            scared, and <span className="lore__highlight-red">completely abandoned</span>. 
            The only comfort she had was a plushie bear they named{' '}
            <span className="lore__highlight-gold">"Rilakka" 🧸</span>.
          </p>

          <p className="lore__text">
            That little monkey was <span className="lore__highlight-gold coin-name">オトメ (Otome)</span>. 
            She went <span className="lore__highlight-red">extremely viral</span> — the image of this tiny 
            baby clinging to her Rilakkuma plushie captured hearts across Japan and the world. 
            She grew up at the zoo, became a mother to <span className="lore__highlight-green">4 children</span>, 
            and eventually a grandmother to <span className="lore__highlight-green">4 grandchildren</span>. 🐵👶
          </p>

          <div className="lore__callout lore__callout--emotional">
            🧸 When Otome was old enough, the Ichikawa Zoo took her plushie from her. 
            They now display Rilakka in a glass case with a sign that reads: 
            <strong>"I've finished raising her."</strong> 😭
          </div>

          <p className="lore__text">
            Now <span className="lore__highlight-gold">18 years old</span>, Otome is a{' '}
            <span className="lore__highlight-green">wise grandma</span> who serves as a{' '}
            <span className="lore__highlight-gold">role model</span> for Punch and all the other monkeys at 
            the zoo. She's living proof that even the most{' '}
            <span className="lore__highlight-red">abandoned beginnings</span> can lead to the most{' '}
            <span className="lore__highlight-green">beautiful stories</span>. 💚
          </p>

          <div className="lore__callout lore__callout--cto">
            👊 "I was apart of the creation and pushing behind OranMama, so I decided to CTO this 
            and not let Otome die. Her story deserves to live on." — <span className="lore__highlight-gold">The Dev</span> 🔥
          </div>

          <div className="lore__timeline">
            <div className="lore__timeline-item">
              <span className="lore__timeline-year">2008</span>
              <span className="lore__timeline-event">Arrived at Ichikawa Zoo — young, scared, with Rilakka 🧸</span>
            </div>
            <div className="lore__timeline-item">
              <span className="lore__timeline-year">2008</span>
              <span className="lore__timeline-event">Went extremely viral across Japan 🇯🇵</span>
            </div>
            <div className="lore__timeline-item">
              <span className="lore__timeline-year">~2012</span>
              <span className="lore__timeline-event">Rilakka taken — "I've finished raising her" 😢</span>
            </div>
            <div className="lore__timeline-item">
              <span className="lore__timeline-year">~2018</span>
              <span className="lore__timeline-event">Became a mom of 4 kids 🐵👶</span>
            </div>
            <div className="lore__timeline-item">
              <span className="lore__timeline-year">2026</span>
              <span className="lore__timeline-event">Grandma to 4 grandkids, role model for Punch 👵💕</span>
            </div>
          </div>

          <div className="lore__buttons">
            <a
              href={token ? `https://dexscreener.com/solana/${token.pairAddress}` : '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary"
            >
              🛒 Buy <span className="coin-name">$Otome</span>
            </a>
            <a href="#chart" className="btn-secondary">
              📊 View Chart
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
