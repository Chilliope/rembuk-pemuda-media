import { useCallback, useEffect, useState } from 'react'
import { animate, onScroll } from 'animejs'
import { ArrowDown, ArrowUpRight, MoveUpRight, Sparkles } from 'lucide-react'
import Topbar from './components/Topbar.jsx'
import SectionLabel from './components/SectionLabel.jsx'
import ArticleCard from './components/ArticleCard.jsx'
import Footer from './components/Footer.jsx'
import { apiGet, getList, getApiBaseUrl } from './lib/api.js'

const FALLBACK_IMAGE = 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85'
const TOPIC_COLORS = ['bg-[#d9f36a]', 'bg-[#ffb9a8]', 'bg-[#b9c9ff]', 'bg-[#c3e8d0]', 'bg-[#f6d58a]']

function formatDate(value) {
  if (!value) return 'TANGGAL TIDAK TERSEDIA'
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return 'TANGGAL TIDAK TERSEDIA'
  return new Intl.DateTimeFormat('id-ID', { day: '2-digit', month: 'short', year: 'numeric' })
    .format(date).replaceAll('.', '').toUpperCase()
}

function formatEventDate(value) {
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return { day: '--', month: '---' }
  return {
    day: new Intl.DateTimeFormat('id-ID', { day: '2-digit' }).format(date),
    month: new Intl.DateTimeFormat('id-ID', { month: 'short' }).format(date).replace('.', '').toUpperCase(),
  }
}

function mapArticle(article, categories) {
  const category = categories.find((item) => Number(item.id) === Number(article.category_id))
  return {
    ...article,
    category: (article.category_name || category?.name || 'CERITA').toUpperCase(),
    date: formatDate(article.published_at),
    author: article.author_name || article.organization_name || 'Ruang Redaksi',
    read: 'Artikel',
    image: article.cover_image_url || FALLBACK_IMAGE,
    excerpt: article.excerpt || 'Baca cerita selengkapnya dari komunitas pemuda.',
  }
}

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
          <div className="hero-photo-main"><img src={FALLBACK_IMAGE} alt="Anak muda berkumpul dan berkolaborasi"/></div>
          <div className="hero-sticker"><span>IDE</span><span>→</span><span>AKSI</span><span>→</span><span>DAMPAK</span></div>
          <div className="hero-caption"><span>01 / 03</span><span>THE NEXT WAVE IS US.</span></div>
        </div>
      </div>
      <div className="hero-footer"><span>SCROLL TO EXPLORE <ArrowDown size={13}/></span><span>BERANI PUNYA SUARA? KAMU DI TEMPAT YANG TEPAT.</span></div>
    </section>
  )
}

function Featured({ article }) {
  if (!article) {
    return (
      <section className="featured-section section-pad" id="cerita">
        <div className="section-heading"><div><SectionLabel number="01">CERITA PILIHAN</SectionLabel><h2>Yang lagi <em>bergerak.</em></h2></div></div>
        <p className="api-empty">Belum ada artikel yang diterbitkan. Cerita pertama akan muncul di sini.</p>
      </section>
    )
  }

  return (
    <section className="featured-section section-pad" id="cerita">
      <div className="section-heading">
        <div><SectionLabel number="01">CERITA PILIHAN</SectionLabel><h2>Yang lagi <em>bergerak.</em></h2></div>
        <a href="#semua-cerita" className="text-link">Semua cerita <ArrowUpRight size={17}/></a>
      </div>
      <div className="featured-grid">
        <a href={`#artikel-${article.slug}`} className="featured-visual reveal">
          <img src={article.image} alt={article.title} />
          <span className="featured-badge">FEATURED STORY <ArrowUpRight size={15}/></span>
          <span className="featured-image-caption">01 — {article.category}</span>
        </a>
        <div className="featured-copy reveal">
          <div className="article-meta"><span className="category-tag">{article.category}</span><span>{article.date}</span></div>
          <h3>{article.title}</h3>
          <p>{article.excerpt}</p>
          <div className="featured-author"><span className="avatar">{article.author.slice(0,1)}</span><div><strong>{article.author}</strong><small>{article.organization_name || 'Kontributor Rembuk Pemuda'}</small></div></div>
          <a className="read-story" href={`#artikel-${article.slug}`}>Baca ceritanya <span><ArrowUpRight size={18}/></span></a>
        </div>
      </div>
    </section>
  )
}

function TopicTicker() {
  return <div className="ticker" id="topik"><div className="ticker-track">{Array.from({length: 2}).map((_,i) => <div className="ticker-content" key={i}><span>IDE SEGAR</span><b>✳</b><span>AKSI NYATA</span><b>✳</b><span>KOMUNITAS</span><b>✳</b><span>MASA DEPAN</span><b>✳</b><span>SUARA MUDA</span><b>✳</b></div>)}</div></div>
}

function TopicSection({ categories }) {
  return (
    <section className="topic-section section-pad">
      <div className="section-heading"><div><SectionLabel number="02">PILIH FREKUENSIMU</SectionLabel><h2>Masuk lewat <em>topik.</em></h2></div><p className="heading-note">Banyak sudut pandang, satu ruang untuk saling menguatkan.</p></div>
      {categories.length ? (
        <div className="topic-grid">{categories.map((item, i) => <a href={`#kategori-${item.slug}`} className={`topic-card ${TOPIC_COLORS[i % TOPIC_COLORS.length]} reveal`} key={item.id}><span className="topic-index">0{i+1} / TOPIK</span><h3>{item.name}</h3><div className="topic-bottom"><span>Jelajahi topik</span><span className="topic-arrow"><ArrowUpRight size={20}/></span></div></a>)}</div>
      ) : <p className="api-empty">Kategori belum tersedia.</p>}
    </section>
  )
}

function LatestStories({ articles }) {
  return (
    <section className="latest-section section-pad" id="semua-cerita">
      <div className="section-heading"><div><SectionLabel number="03">DARI RUANG REDAKSI</SectionLabel><h2>Baru saja <em>terbit.</em></h2></div></div>
      {articles.length ? <div className="stories-grid">{articles.map((article, i) => <ArticleCard key={article.id} article={article} index={i}/>)}</div> : <p className="api-empty">Belum ada artikel lainnya. Pantau terus ruang redaksi kami.</p>}
    </section>
  )
}

function Agenda({ events }) {
  return (
    <section className="agenda-section section-pad" id="agenda">
      <div className="agenda-intro"><SectionLabel number="04">KETEMU DI DUNIA NYATA</SectionLabel><h2>Jangan cuma<br/><em>jadi penonton.</em></h2><p>Temukan ruang untuk belajar, ngobrol, dan bikin sesuatu bareng.</p><a href="#agenda-list" className="agenda-link">Jelajahi agenda <ArrowUpRight size={17}/></a></div>
      <div className="agenda-list" id="agenda-list">
        {events.length ? events.map((event) => {
          const date = formatEventDate(event.starts_at)
          return <a href={`#agenda-${event.slug}`} className="event-row reveal" key={event.id}><div className="event-date"><strong>{date.day}</strong><span>{date.month}</span></div><div className="event-info"><span>{event.organization_name || 'AGENDA KOMUNITAS'}</span><h3>{event.title}</h3><small>{event.location || 'Lokasi menyusul'}</small></div><span className="event-arrow"><ArrowUpRight size={21}/></span></a>
        }) : <p className="api-empty">Belum ada agenda mendatang yang dipublikasikan.</p>}
      </div>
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

function ApiNotice({ error, onRetry }) {
  if (!error) return null
  return (
    <div className="api-notice" role="status">
      <div><strong>Data belum berhasil dimuat.</strong><span>{error}</span></div>
      <button type="button" onClick={onRetry}>Coba lagi</button>
    </div>
  )
}

export default function App() {
  const [articles, setArticles] = useState([])
  const [categories, setCategories] = useState([])
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [apiError, setApiError] = useState('')

  const loadHomepage = useCallback(async () => {
    setLoading(true)
    setApiError('')
    const results = await Promise.allSettled([
      apiGet('/articles?per_page=7'),
      apiGet('/categories'),
      apiGet('/events'),
    ])

    const failures = []
    if (results[0].status === 'fulfilled') {
      const rawArticles = getList(results[0].value)
      const categoryRows = results[1].status === 'fulfilled' ? getList(results[1].value) : []
      setArticles(rawArticles.map((article) => mapArticle(article, categoryRows)))
    } else {
      setArticles([])
      failures.push(`Artikel: ${results[0].reason.message}`)
    }

    if (results[1].status === 'fulfilled') setCategories(getList(results[1].value))
    else {
      setCategories([])
      failures.push(`Kategori: ${results[1].reason.message}`)
    }

    if (results[2].status === 'fulfilled') setEvents(getList(results[2].value))
    else {
      setEvents([])
      failures.push(`Agenda: ${results[2].reason.message}`)
    }

    setApiError(failures.join(' • '))
    setLoading(false)
  }, [])

  useEffect(() => { loadHomepage() }, [loadHomepage])

  useEffect(() => {
    animate('.hero-kicker', { opacity: [0, 1], translateY: [18, 0], duration: 700, ease: 'out(3)' })
    animate('.hero-title', { opacity: [0, 1], translateY: [40, 0], duration: 900, delay: 150, ease: 'out(3)' })
    animate('.hero-art', { opacity: [0, 1], translateX: [35, 0], duration: 1000, delay: 250, ease: 'out(3)' })
    animate('.hero-sticker', { scale: [0.6, 1], rotate: [-12, 5], opacity: [0, 1], duration: 850, delay: 700, ease: 'out(4)' })
  }, [])

  useEffect(() => {
    if (loading) return
    document.querySelectorAll('.reveal').forEach((el) => {
      onScroll({
        target: el,
        enter: 'bottom-=80',
        onEnter: () => animate(el, { opacity: [0, 1], translateY: [24, 0], duration: 700, ease: 'out(3)' }),
      })
    })
  }, [loading, articles.length, categories.length, events.length])

  const featuredArticle = articles[0]
  const latestArticles = articles.slice(1)

  return (
    <>
      <Topbar/>
      <main>
        <Hero/>
        <ApiNotice error={apiError} onRetry={loadHomepage}/>
        {loading && <div className="api-loading">SEDANG MENGAMBIL CERITA DARI RUANG REDAKSI...</div>}
        <Featured article={featuredArticle}/>
        <TopicTicker/>
        <TopicSection categories={categories}/>
        <LatestStories articles={latestArticles}/>
        <Agenda events={events}/>
        <JoinBanner/>
      </main>
      <Footer/>
    </>
  )
}
