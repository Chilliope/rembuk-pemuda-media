import { ArrowUpRight, Instagram, Youtube } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="footer" id="tentang">
      <div className="footer-top">
        <div>
          <a href="#home" className="brand footer-brand"><span className="brand-mark">r.</span><span className="brand-name">rembuk<span>pemuda</span></span></a>
          <p className="footer-statement">Suara muda.<br/><span>Dampak nyata.</span></p>
        </div>
        <div className="footer-note">
          <span className="eyebrow">PUNYA CERITA?</span>
          <p>Gerakan baik dimulai saat kita berani membagikannya.</p>
          <a href="#gabung" className="footer-link">Mulai berkolaborasi <ArrowUpRight size={17}/></a>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© 2026 REMBUK PEMUDA. DIBUAT UNTUK BERTUMBUH BERSAMA.</span>
        <div className="flex items-center gap-4"><a href="#instagram" aria-label="Instagram"><Instagram size={17}/></a><a href="#youtube" aria-label="Youtube"><Youtube size={18}/></a></div>
        <span>MADE WITH PURPOSE IN INDONESIA ✳</span>
      </div>
    </footer>
  )
}