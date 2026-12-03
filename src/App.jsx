import { useEffect } from 'react'
import { animate, stagger, onScroll } from 'animejs'
import { ArrowDown, ArrowRight, ArrowUpRight, MoveUpRight, Sparkles } from 'lucide-react'
import Topbar from './components/Topbar.jsx'
import SectionLabel from './components/SectionLabel.jsx'
import ArticleCard from './components/ArticleCard.jsx'
import Footer from './components/Footer.jsx'
import { articles, categories, events } from './data/content.js'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-orbit orbit-one" />
      <div className="hero-orbit orbit-two" />
      <div className="hero-topline"><span>MEDIA KOLABORASI ANAK MUDA</span><span>EST. 2026 — INDONESIA</span></div>
      <div className="hero-content">
        <div className="hero-copy">
          <div className="hero-kicker"><Sparkles size={14}/> BUKAN CUMA BACA. IKUT GERAK.</div>
          <h1 className="hero-title">CERITA KITA,<br/><span className="title-outline">RUANG KITA.</span></h1>
          <div className="hero-bottom">
            <p>Tempat ide, aksi, dan cerita anak muda bertemu. Dari komunitas untuk semua, karena perubahan selalu punya cerita.</p>
            <a href="#cerita" className="round-cta"><ArrowDown size={22}/><span>JELAJAHI<br/>CERITA</span></a>
          </div>
        </div>
        <div className="hero-art">
          <div className="hero-photo-main"><img src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=90" alt="Anak muda berkumpul dan berkolaborasi"/></div>
          <div className="hero-sticker"><span>IDE</span><span>→</span><span>AKSI</span><span>→</span><span>DAMPAK</span></div>
          <div className="hero-caption"><span>01 / 03</span><span>THE NEXT WAVE IS US.</span></div>
        </div>
      </div>
      <div className="hero-footer"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>BERANI PUNYA SUARA? KAMU DI TEMPAT YANG TEPAT.</span></div>
    </section>
  )
}

function Featured() {
  const feature = articles[0]
  return (
    <section className="featured-section section-pad" id="cerita">
      <div className="section-heading">
        <div><SectionLabel number="01">CERITA PILIHAN</SectionLabel><h2>Yang lagi <em>bergerak.</em></h2></div>
        <a href="#semua-cerita" className="text-link">Semua cerita <ArrowUpRight size={17}/></a>
      </div>
      <div className="featured-grid">
        <a href="#baca" className="featured-visual reveal">
          <img src={feature.image} alt="Orang-orang muda berdiskusi dan berkolaborasi" />
          <span className="featured-badge">FEATURED STORY <ArrowUpRight size={15}/></span>
          <span className="featured-image-caption">01 — COMMUNITY CULTURE</span>
        </a>
        <div className="featured-copy reveal">
          <div className="article-meta"><span className="category-tag">{feature.category}</span><span>{feature.date}</span></div>
          <h3>{feature.title}</h3>
          <p>{feature.excerpt}</p>
          <div className="featured-author"><span className="avatar">N</span><div><strong>{feature.author}</strong><small>Kontributor Rembuk Pemuda</small></div></div>
          <a className="read-story" href="#baca">Baca ceritanya <span><ArrowUpRight size={18}/></span></a>
        </div>
      </div>
    </section>
  )
}

function TopicTicker() {
  return <div className="ticker" id="topik"><div className="ticker-track">{Array.from({length: 2}).map((_,i) => <div className="ticker-content" key={i}><span>IDE SEGAR</span><b>✳</b><span>AKSI NYATA</span><b>✳</b><span>KOMUNITAS</span><b>✳</b><span>MASA DEPAN</span><b>✳</b><span>SUARA MUDA</span><b>✳</b></div>)}</div></div>
}

function TopicSection() {
  return (
    <section className="topic-section section-pad">
      <div className="section-heading"><div><SectionLabel number="02">PILIH FREKUENSIMU</SectionLabel><h2>Masuk lewat <em>topik.</em></h2></div><p className="heading-note">Banyak sudut pandang, satu ruang untuk saling menguatkan.</p></div>
      <div className="topic-grid">{categories.map((item, i) => <a href="#topik" className={`topic-card ${item.color} reveal`} key={item.name}><span className="topic-index">0{i+1} / TOPIK</span><h3>{item.name}</h3><div className="topic-bottom"><span>{item.count}</span><span className="topic-arrow"><ArrowUpRight size={20}/></span></div></a>)}</div>
    </section>
  )
}

function LatestStories() {
  return (
    <section className="latest-section section-pad" id="semua-cerita">
      <div className="section-heading"><div><SectionLabel number="03">DARI RUANG REDAKSI</SectionLabel><h2>Baru saja <em>terbit.</em></h2></div><a href="#arsip" className="text-link">Lihat arsip <ArrowUpRight size={17}/></a></div>
      <div className="stories-grid">{articles.slice(1).map((article, i) => <ArticleCard key={article.id} article={article} index={i}/>)}</div>
    </section>
  )
}

function Agenda() {
  return (
    <section className="agenda-section section-pad" id="agenda">
      <div className="agenda-intro"><SectionLabel number="04">KETEMU DI DUNIA NYATA</SectionLabel><h2>Jangan cuma<br/><em>jadi penonton.</em></h2><p>Temukan ruang untuk belajar, ngobrol, dan bikin sesuatu bareng.</p><a href="#kalender" className="agenda-link">Jelajahi agenda <ArrowUpRight size={17}/></a></div>
      <div className="agenda-list">{events.map((event, i) => <a href="#agenda-detail" className="event-row reveal" key={event.title}><div className="event-date"><strong>{event.day}</strong><span>{event.month}</span></div><div className="event-info"><span>{event.type}</span><h3>{event.title}</h3><small>{event.place}</small></div><span className="event-arrow"><ArrowUpRight size={21}/></span></a>)}</div>
    </section>
  )
}

function JoinBanner() {
  return (
    <section className="join-section section-pad" id="gabung">
      <div className="join-card reveal"><div className="join-spark">✳</div><span className="eyebrow">YOUR VOICE BELONGS HERE</span><h2>Punya cerita?<br/><span>Punya gerakan?</span></h2><p>Jangan simpan sendiri. Bawa ide dan komunitasmu ke ruang yang lebih luas.</p><a href="mailto:halo@rembukpemuda.id" className="join-large">YUK, KOLABORASI <MoveUpRight size={22}/></a><div className="join-watermark">RP.</div></div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    animate('.hero-kicker', { opacity: [0, 1], translateY: [18, 0], duration: 700, ease: 'out(3)' })
    animate('.hero-title', { opacity: [0, 1], translateY: [40, 0], duration: 900, delay: 150, ease: 'out(3)' })
    animate('.hero-art', { opacity: [0, 1], translateX: [35, 0], duration: 1000, delay: 250, ease: 'out(3)' })
    animate('.hero-sticker', { scale: [0.6, 1], rotate: [-12, 5], opacity: [0, 1], duration: 850, delay: 700, ease: 'out(4)' })
    document.querySelectorAll('.reveal').forEach((el) => {
      onScroll({
        target: el,
        enter: 'bottom-=80',
        onEnter: () => animate(el, { opacity: [0, 1], translateY: [24, 0], duration: 700, ease: 'out(3)' }),
      })
    })
    return () => {}
  }, [])

  return <><Topbar/><main><Hero/><Featured/><TopicTicker/><TopicSection/><LatestStories/><Agenda/><JoinBanner/></main><Footer/></>
}