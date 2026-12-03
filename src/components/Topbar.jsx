import { ArrowUpRight, Menu, Search } from 'lucide-react'

export default function Topbar() {
  return (
    <header className="topbar">
      <a href="#home" className="brand" aria-label="Rembuk Pemuda beranda">
        <span className="brand-mark">r.</span>
        <span className="brand-name">rembuk<span>pemuda</span></span>
      </a>

      <nav className="hidden md:flex items-center gap-8">
        <a className="nav-link active" href="#cerita">Cerita</a>
        <a className="nav-link" href="#topik">Topik</a>
        <a className="nav-link" href="#agenda">Agenda</a>
        <a className="nav-link" href="#tentang">Tentang</a>
      </nav>

      <div className="flex items-center gap-3">
        <button className="icon-button hidden sm:grid" aria-label="Cari"><Search size={18}/></button>
        <a href="#gabung" className="join-button">Gabung gerakan <ArrowUpRight size={16}/></a>
        <button className="icon-button md:hidden" aria-label="Buka menu"><Menu size={20}/></button>
      </div>
    </header>
  )
}