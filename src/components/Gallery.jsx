import { useState } from 'react';
import gallery1 from '../assets/gallery1.jpg';
import gallery2 from '../assets/gallery2.png';
import gallery3 from '../assets/gallery3.png';
import gallery4 from '../assets/gallery4.png';
import gallery5 from '../assets/gallery5.png';

const GALLERY_ITEMS = [
  {
    src: gallery1,
    alt: 'Baby Otome clinging to Rilakkuma plushie',
    caption: '🧸 Baby Otome & Her Beloved Rilakka',
    tag: 'ICONIC',
    year: '2008',
    rotate: -3,
  },
  {
    src: gallery2,
    alt: 'Young Otome with Rilakkuma at Ichikawa Zoo',
    caption: '🐵 Little Otome — First Days at the Zoo',
    tag: 'ADORABLE',
    year: '2008',
    rotate: 2,
  },
  {
    src: gallery3,
    alt: 'Otome as a mother with her baby',
    caption: '👶 Mama Otome — Raising the Next Gen',
    tag: 'HEARTFELT',
    year: '~2018',
    rotate: -1,
  },
  {
    src: gallery4,
    alt: 'Rilakka plushie on display at Ichikawa Zoo',
    caption: '😭 "I\'ve finished raising her." — Rilakka\'s Case',
    tag: 'EMOTIONAL',
    year: '~2012',
    rotate: 3,
  },
  {
    src: gallery5,
    alt: 'Otome family group at the zoo',
    caption: '💕 The Otome Family — Grandma & The Gang',
    tag: 'FAMILY',
    year: '2026',
    rotate: -2,
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');

  const filters = ['ALL', 'ICONIC', 'ADORABLE', 'HEARTFELT', 'EMOTIONAL', 'FAMILY'];
  const filtered = activeFilter === 'ALL'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((g) => g.tag === activeFilter);

  return (
    <section className="gallery" id="gallery">
      {/* Floating stickers */}
      <span className="sticker sticker--float" style={{ top: '5%', left: '3%', animationDelay: '0s' }}>📸</span>
      <span className="sticker sticker--spin" style={{ top: '12%', right: '4%', animationDelay: '0.5s' }}>🐒</span>
      <span className="sticker sticker--swing" style={{ bottom: '8%', left: '5%', animationDelay: '1s' }}>🧸</span>
      <span className="sticker sticker--drift" style={{ bottom: '15%', right: '3%', animationDelay: '1.5s' }}>🌸</span>
      <span className="sticker sticker--float" style={{ top: '45%', left: '1%', animationDelay: '2s' }}>💖</span>

      {/* Section Title */}
      <div className="gallery__header animate-in">
        <div className="gallery__title-badge">📸</div>
        <h2 className="gallery__title">
          Otome Through<br />
          <span className="gallery__title-accent">The Years</span>
        </h2>
        <p className="gallery__subtitle">
          From baby with a plushie to beloved grandma — every moment tells a story 🐵✨
        </p>
      </div>

      {/* Filter Pills */}
      <div className="gallery__filters animate-in delay-1">
        {filters.map((f) => (
          <button
            key={f}
            className={`gallery__filter-pill ${activeFilter === f ? 'gallery__filter-pill--active' : ''}`}
            onClick={() => setActiveFilter(f)}
          >
            {f === 'ALL' && '🌟 '}
            {f === 'ICONIC' && '⭐ '}
            {f === 'ADORABLE' && '🥰 '}
            {f === 'HEARTFELT' && '💚 '}
            {f === 'EMOTIONAL' && '😢 '}
            {f === 'FAMILY' && '👨‍👩‍👧‍👦 '}
            {f}
          </button>
        ))}
      </div>

      {/* Masonry-style Grid */}
      <div className="gallery__grid">
        {filtered.map((item, i) => (
          <div
            key={item.tag + i}
            className="gallery__card gallery__card-enter"
            style={{ '--card-rotate': `${item.rotate}deg`, animationDelay: `${i * 0.1}s` }}
            onClick={() => setLightbox(item)}
          >
            {/* Tape decoration on top */}
            <div className="gallery__tape" />

            {/* Year tag */}
            <div className="gallery__year-tag">{item.year}</div>

            {/* Category sticker */}
            <div className="gallery__category-sticker">{item.tag}</div>

            {/* Image */}
            <div className="gallery__img-wrap">
              <img src={item.src} alt={item.alt} className="gallery__img" loading="lazy" />
              <div className="gallery__img-overlay">
                <span className="gallery__zoom-icon">🔍</span>
              </div>
            </div>

            {/* Caption */}
            <div className="gallery__caption">{item.caption}</div>
          </div>
        ))}
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <div className="gallery__empty animate-in">
          <span style={{ fontSize: '3rem' }}>🙈</span>
          <p>No photos found for this filter!</p>
        </div>
      )}

      {/* Lightbox */}
      {lightbox && (
        <div className="gallery__lightbox" onClick={() => setLightbox(null)}>
          <div className="gallery__lightbox-inner" onClick={(e) => e.stopPropagation()}>
            <button className="gallery__lightbox-close" onClick={() => setLightbox(null)}>✕</button>
            <div className="gallery__lightbox-tag">{lightbox.tag}</div>
            <img src={lightbox.src} alt={lightbox.alt} className="gallery__lightbox-img" />
            <div className="gallery__lightbox-caption">
              <span className="gallery__lightbox-year">{lightbox.year}</span>
              <span>{lightbox.caption}</span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
