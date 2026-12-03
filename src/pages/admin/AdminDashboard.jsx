import { useEffect, useMemo, useState } from 'react'
import { animate } from 'animejs'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, BookOpen, CalendarDays,
  ChevronDown, ChevronLeft, ChevronRight, FileText, FolderOpen, Image,
  LayoutDashboard, LogOut, Menu, MessageCircle, Plus, Search, Settings2,
  ShieldCheck, Sparkles, Users, X, Heart, Share2, CircleHelp, Command,
  ExternalLink, Trash2, FileImage, Eye, RefreshCw,
} from 'lucide-react'
import { apiGet, apiRequest, getApiBaseUrl, getList } from '../../lib/api.js'

const navigation = [
  { label: 'Workspace', items: [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'news', label: 'Berita & artikel', icon: FileText, count: 'CMS' },
    { id: 'events', label: 'Agenda & event', icon: CalendarDays },
    { id: 'gallery', label: 'Galeri', icon: Image },
    { id: 'documents', label: 'Dokumen', icon: FolderOpen },
  ]},
  { label: 'Community', items: [
    { id: 'comments', label: 'Komentar', icon: MessageCircle },
    { id: 'members', label: 'Anggota & bidang', icon: Users },
  ]},
  { label: 'Administration', items: [
    { id: 'admins', label: 'Administrator', icon: ShieldCheck },
    { id: 'settings', label: 'Pengaturan', icon: Settings2 },
  ]},
]

const pageMeta = {
  overview: ['Good afternoon', 'Ruang kendali Rembuk Pemuda'],
  news: ['Publikasi', 'Berita & artikel'],
  events: ['Kalender komunitas', 'Agenda & event'],
  gallery: ['Dokumentasi', 'Galeri'],
  documents: ['Pusat arsip', 'Dokumen'],
  comments: ['Community pulse', 'Komentar'],
  members: ['People & teams', 'Anggota & bidang'],
  admins: ['Access control', 'Administrator'],
  settings: ['Workspace setup', 'Pengaturan'],
}

const modules = [
  { id: 'news', title: 'Berita & artikel', description: 'Tulis cerita, kelola draft, dan terbitkan publikasi.', icon: FileText, tint: 'bg-[#e5edc7]', tag: 'EDITORIAL' },
  { id: 'events', title: 'Agenda & event', description: 'Atur kegiatan, jadwal, lokasi, dan pendaftaran.', icon: CalendarDays, tint: 'bg-[#f7dfd4]', tag: 'ACTIVATION' },
  { id: 'gallery', title: 'Galeri', description: 'Kurasi foto dan dokumentasi kegiatan komunitas.', icon: Image, tint: 'bg-[#e2e8f8]', tag: 'VISUALS' },
  { id: 'documents', title: 'Dokumen', description: 'Simpan publikasi, laporan, dan arsip organisasi.', icon: FolderOpen, tint: 'bg-[#f2e9c9]', tag: 'LIBRARY' },
]

function initials(name = 'Rembuk Pemuda') {
  return name.split(' ').filter(Boolean).slice(0, 2).map((part) => part[0]).join('').toUpperCase()
}

function FloatingCard({ children, className = '' }) {
  return <section className={`rounded-[1.35rem] border border-[#e9e8e1] bg-white shadow-[0_18px_55px_-38px_rgba(28,31,24,.28)] ${className}`}>{children}</section>
}

function MetricCard({ label, value, note, icon: Icon, accent = 'bg-[#e9efda]' }) {
  return (
    <FloatingCard className="p-5 sm:p-6">
      <div className="flex items-start justify-between gap-3">
        <div><p className="text-[11px] font-semibold uppercase tracking-[.13em] text-[#92958b]">{label}</p><p className="mt-4 text-3xl font-semibold tracking-[-.07em] text-[#24271f]">{value}</p></div>
        <span className={`grid h-10 w-10 place-items-center rounded-2xl ${accent}`}><Icon size={18}/></span>
      </div>
      <p className="mt-3 text-xs text-[#96988f]">{note}</p>
    </FloatingCard>
  )
}

function EmptyModule({ title, description, icon: Icon, onBack }) {
  return (
    <FloatingCard className="flex min-h-[360px] flex-col items-center justify-center px-6 py-12 text-center">
      <div className="grid h-16 w-16 place-items-center rounded-[1.4rem] bg-[#eff2e7] text-[#4d5c36]"><Icon size={27}/></div>
      <span className="mt-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#a0a397]">Workspace module</span>
      <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#292c24]">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-[#85887e]">{description}</p>
      <p className="mt-6 rounded-full border border-[#e8e9e1] bg-[#fafaf7] px-4 py-2 text-[11px] text-[#777b70]">Modul siap untuk integrasi API berikutnya</p>
      <button onClick={onBack} className="mt-5 text-xs font-semibold text-[#53633b] hover:underline">Kembali ke overview</button>
    </FloatingCard>
  )
}

function Overview({ user, onNavigate }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <MetricCard label="Total publikasi" value="—" note="Data menunggu endpoint analitik" icon={BookOpen}/>
        <MetricCard label="Agenda aktif" value="—" note="Agenda yang akan datang" icon={CalendarDays} accent="bg-[#f9e8df]"/>
        <MetricCard label="Komentar baru" value="—" note="Menunggu integrasi moderasi" icon={MessageCircle} accent="bg-[#e7eafb]"/>
        <MetricCard label="Anggota terverifikasi" value="—" note="Keanggotaan Rembuk Pemuda" icon={Users} accent="bg-[#f5edcf]"/>
      </div>

      <div className="grid gap-5 xl:grid-cols-[1.45fr_.85fr]">
        <FloatingCard className="overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#efefe9] px-5 py-5 sm:px-6">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#9b9e92]">Your workspace</p><h3 className="mt-1 text-lg font-semibold tracking-tight">Mulai dari sini</h3></div>
            <span className="rounded-full bg-[#eff2e7] px-3 py-1.5 text-[10px] font-semibold text-[#5d6b45]">CONTENT STUDIO</span>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-2 sm:p-5">
            {modules.map(({ id, title, description, icon: Icon, tint, tag }) => (
              <button key={id} onClick={() => onNavigate(id)} className="group rounded-2xl border border-[#efefe9] p-4 text-left transition duration-300 hover:-translate-y-1 hover:border-[#dce2ce] hover:shadow-[0_14px_30px_-24px_rgba(25,35,16,.5)]">
                <div className="flex items-center justify-between"><span className={`grid h-10 w-10 place-items-center rounded-xl ${tint}`}><Icon size={18}/></span><ArrowUpRight size={17} className="text-[#a5a89c] transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#39462c]"/></div>
                <p className="mt-5 text-[9px] font-semibold tracking-[.17em] text-[#a1a397]">{tag}</p>
                <h4 className="mt-1 font-semibold text-[#292c24]">{title}</h4>
                <p className="mt-1.5 text-xs leading-5 text-[#8b8e83]">{description}</p>
              </button>
            ))}
          </div>
        </FloatingCard>

        <div className="space-y-5">
          <FloatingCard className="overflow-hidden">
            <div className="bg-[#283021] p-5 text-[#f5f4ed] sm:p-6">
              <div className="flex items-center justify-between"><span className="text-[10px] font-semibold uppercase tracking-[.17em] text-[#c5d59b]">Your access</span><ShieldCheck size={18} className="text-[#d9f36a]"/></div>
              <div className="mt-5 flex items-center gap-3">
                <div className="grid h-11 w-11 place-items-center rounded-2xl bg-[#d9f36a] text-sm font-bold text-[#283021]">{initials(user?.name)}</div>
                <div className="min-w-0"><p className="truncate text-sm font-semibold">{user?.name || 'Administrator'}</p><p className="mt-0.5 truncate text-[11px] text-white/55">{user?.email || 'Akun terhubung'}</p></div>
              </div>
              <div className="mt-5 flex flex-wrap gap-2"><span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-medium">{user?.platform_role || user?.platformRole || 'Admin'}</span><span className="rounded-full bg-[#d9f36a]/15 px-3 py-1.5 text-[10px] font-medium text-[#d9f36a]">Rembuk Pemuda</span></div>
            </div>
            <div className="p-5"><p className="text-xs leading-5 text-[#85887e]">Akses dan bidang mengikuti penugasan yang diberikan Super Admin.</p><button onClick={() => onNavigate('members')} className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#52613b]">Lihat keanggotaan <ArrowUpRight size={14}/></button></div>
          </FloatingCard>
          <FloatingCard className="p-5">
            <div className="flex items-center gap-2 text-[#66764a]"><Sparkles size={16}/><span className="text-[10px] font-semibold uppercase tracking-[.15em]">Workspace note</span></div>
            <h3 className="mt-3 text-base font-semibold tracking-tight">Satu ruang, banyak suara.</h3>
            <p className="mt-2 text-xs leading-5 text-[#85887e]">Pastikan setiap publikasi memiliki penulis dan bidang yang tepat agar kontribusi anggota tetap terlihat.</p>
          </FloatingCard>
        </div>
      </div>
    </div>
  )
}


function ExternalMediaWorkspace({ type, user }) {
  const isImage = type === 'image'
  const [items, setItems] = useState([])
  const [departments, setDepartments] = useState([])
  const [name, setName] = useState('')
  const [url, setUrl] = useState('')
  const [departmentId, setDepartmentId] = useState('')
  const [altText, setAltText] = useState('')
  const [busy, setBusy] = useState(false)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')
  const [preview, setPreview] = useState(null)

  const load = async () => {
    setLoading(true)
    setError('')
    try {
      const [mediaPayload, departmentPayload] = await Promise.all([
        apiGet(`/admin/media?type=${type}`),
        apiGet('/admin/media/departments'),
      ])
      setItems(getList(mediaPayload))
      setDepartments(getList(departmentPayload))
    } catch (err) {
      setError(err.message || 'Media belum berhasil dimuat.')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [type])

  const makePreview = (value) => {
    try {
      const parsed = new URL(value)
      if (!['https:', 'http:'].includes(parsed.protocol)) return null
      const host = parsed.hostname.toLowerCase()
      if (host === 'drive.google.com') {
        const id = parsed.pathname.match(/\/file\/d\/([\w-]+)/)?.[1]
        return id ? { kind: 'frame', src: `https://drive.google.com/file/d/${id}/preview` } : null
      }
      if (host === 'docs.google.com') {
        const match = parsed.pathname.match(/\/(document|spreadsheets|presentation)\/d\/([\w-]+)/)
        return match ? { kind: 'frame', src: `https://docs.google.com/${match[1]}/d/${match[2]}/preview` } : null
      }
      if (isImage) return { kind: 'image', src: value }
      if (/\.pdf($|\?)/i.test(value)) return { kind: 'frame', src: value }
      return null
    } catch { return null }
  }

  const submit = async (event) => {
    event.preventDefault()
    setBusy(true)
    setError('')
    setNotice('')
    try {
      await apiRequest('/admin/media', {
        method: 'POST',
        body: {
          file_name: name.trim(),
          file_url: url.trim(),
          media_type: type,
          department_id: departmentId ? Number(departmentId) : null,
          alt_text: altText.trim(),
        },
      })
      setName('')
      setUrl('')
      setAltText('')
      setNotice('Tautan berhasil ditambahkan ke pustaka media.')
      setPreview(null)
      await load()
    } catch (err) {
      setError(err.message || 'Tautan gagal disimpan.')
    } finally {
      setBusy(false)
    }
  }

  const remove = async (id) => {
    if (!window.confirm('Hapus tautan ini dari pustaka media?')) return
    try {
      await apiRequest(`/admin/media/${id}`, { method: 'DELETE' })
      setItems((current) => current.filter((item) => Number(item.id) !== Number(id)))
    } catch (err) {
      setError(err.message || 'Tautan gagal dihapus.')
    }
  }

  return (
    <div className="grid items-start gap-5 2xl:grid-cols-[minmax(0,1.1fr)_minmax(320px,.9fr)]">
      <div className="space-y-5">
        <FloatingCard className="p-5 sm:p-6">
          <div className="flex items-start justify-between gap-3">
            <div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#92998a]">External media library</p><h3 className="mt-1 text-lg font-semibold">{isImage ? 'Tambahkan foto ke galeri' : 'Tambahkan dokumen'}</h3><p className="mt-1 max-w-xl text-xs leading-5 text-[#858a7d]">File tetap berada di layanan asal. Rembuk Pemuda hanya menyimpan URL dan menampilkan preview jika sumber mendukung embed.</p></div>
            <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${isImage ? 'bg-[#e2e8f8] text-[#4d5e91]' : 'bg-[#f2e9c9] text-[#82703c]'}`}>{isImage ? <FileImage size={19}/> : <FileText size={19}/>}</span>
          </div>
          <form onSubmit={submit} className="mt-6 space-y-4">
            <label className="block"><span className="mb-1.5 block text-[11px] font-semibold text-[#555b4d]">Nama {isImage ? 'foto' : 'dokumen'}</span><input required maxLength={255} value={name} onChange={(e) => setName(e.target.value)} placeholder={isImage ? 'Dokumentasi kegiatan pemuda' : 'AD/ART Rembuk Pemuda'} className="w-full rounded-xl border border-[#e7e9e1] bg-[#fafbf8] px-4 py-3 text-sm outline-none transition focus:border-[#9bab7d]"/></label>
            <label className="block"><span className="mb-1.5 block text-[11px] font-semibold text-[#555b4d]">External URL</span><input required type="url" value={url} onChange={(e) => {setUrl(e.target.value);setPreview(makePreview(e.target.value))}} placeholder="https://drive.google.com/..." className="w-full rounded-xl border border-[#e7e9e1] bg-[#fafbf8] px-4 py-3 text-sm outline-none transition focus:border-[#9bab7d]"/><span className="mt-1.5 block text-[10px] text-[#999d91]">Pastikan izin berbagi file sudah diatur agar dapat dilihat publik.</span></label>
            {departments.length > 0 && <label className="block"><span className="mb-1.5 block text-[11px] font-semibold text-[#555b4d]">Bidang pengunggah</span><select value={departmentId} onChange={(e) => setDepartmentId(e.target.value)} required disabled={!departments.length} className="w-full rounded-xl border border-[#e7e9e1] bg-[#fafbf8] px-4 py-3 text-sm outline-none focus:border-[#9bab7d] disabled:cursor-not-allowed disabled:opacity-60"><option value="">{departments.length ? "Pilih bidang" : "Belum ada bidang yang ditugaskan"}</option>{departments.map((d) => <option key={d.id} value={d.id}>{d.name}</option>)}</select>{!departments.length && <span className="mt-1.5 block text-[10px] text-[#a56b5b]">Minta Super Admin membuat bidang dan menetapkan bidang ke akun admin sebelum menambahkan media.</span>}</label>}
            <label className="block"><span className="mb-1.5 block text-[11px] font-semibold text-[#555b4d]">{isImage ? 'Teks alternatif' : 'Deskripsi singkat'} <span className="font-normal text-[#a0a397]">(opsional)</span></span><input maxLength={255} value={altText} onChange={(e) => setAltText(e.target.value)} placeholder={isImage ? 'Deskripsi foto untuk aksesibilitas' : 'Keterangan isi dokumen'} className="w-full rounded-xl border border-[#e7e9e1] bg-[#fafbf8] px-4 py-3 text-sm outline-none focus:border-[#9bab7d]"/></label>
            {error && <p role="alert" className="rounded-xl bg-[#fff0e9] px-3 py-2.5 text-xs text-[#a9573c]">{error}</p>}
            {notice && <p role="status" className="rounded-xl bg-[#eef4e3] px-3 py-2.5 text-xs text-[#53633b]">{notice}</p>}
            <div className="flex flex-wrap gap-2"><button disabled={busy || !departments.length} className="inline-flex items-center gap-2 rounded-xl bg-[#293122] px-4 py-3 text-xs font-semibold text-white transition hover:bg-[#414c35] disabled:opacity-50"><Plus size={15}/>{busy ? 'Menyimpan...' : 'Simpan tautan'}</button><button type="button" onClick={() => setPreview(makePreview(url))} disabled={!url} className="inline-flex items-center gap-2 rounded-xl border border-[#e5e8df] bg-white px-4 py-3 text-xs font-semibold text-[#68725b] disabled:opacity-40"><Eye size={14}/> Cek preview</button></div>
          </form>
        </FloatingCard>
        <FloatingCard className="p-5 sm:p-6">
          <div className="flex items-center justify-between gap-3"><div><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#92998a]">Saved links</p><h3 className="mt-1 text-lg font-semibold">{isImage ? 'Foto galeri' : 'Pustaka dokumen'}</h3></div><button onClick={load} className="grid h-9 w-9 place-items-center rounded-xl border border-[#e7e9e1] text-[#68725b]" title="Muat ulang"><RefreshCw size={15}/></button></div>
          {loading ? <p className="py-8 text-center text-xs text-[#92978a]">Memuat pustaka...</p> : items.length ? <div className="mt-4 grid gap-3 sm:grid-cols-2">{items.map((item) => <article key={item.id} className="overflow-hidden rounded-2xl border border-[#eceee7] bg-[#fbfcf9]">
            <div className="grid h-36 place-items-center overflow-hidden bg-[#f0f2eb]">
              {item.media_type === 'image' && item.provider !== 'Google Drive' ? <img src={item.file_url} alt={item.alt_text || item.file_name} loading="lazy" className="h-full w-full object-cover"/> : item.embed_url ? <iframe title={item.file_name} src={item.embed_url} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-presentation" className="h-full w-full border-0"/> : <FileText size={34} className="text-[#8a927b]"/>}
            </div>
            <div className="p-3"><div className="flex items-start justify-between gap-2"><div className="min-w-0"><h4 className="truncate text-xs font-semibold text-[#33382d]">{item.file_name}</h4><p className="mt-1 text-[10px] text-[#92978a]">{item.provider || 'External link'}{item.department_name ? ` · ${item.department_name}` : ''}</p></div><button onClick={() => remove(item.id)} className="rounded-lg p-1.5 text-[#a56b5b] hover:bg-[#f8e9e3]" title="Hapus tautan"><Trash2 size={14}/></button></div><a href={item.file_url} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-[10px] font-semibold text-[#61734a]">Buka sumber <ExternalLink size={11}/></a></div>
          </article>)}</div> : <div className="py-10 text-center"><div className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-[#eff2e7] text-[#71805a]">{isImage ? <Image size={20}/> : <FileText size={20}/>}</div><p className="mt-3 text-sm font-semibold text-[#4b5143]">Belum ada tautan tersimpan</p><p className="mt-1 text-xs text-[#92978a]">Tambahkan URL eksternal melalui form di atas.</p></div>}
        </FloatingCard>
      </div>
      <div className="space-y-4">
        <FloatingCard className="overflow-hidden">
          <div className="border-b border-[#efefe9] px-5 py-4"><p className="text-[10px] font-semibold uppercase tracking-[.18em] text-[#92998a]">Live preview</p><h3 className="mt-1 text-base font-semibold">Pratinjau sumber</h3></div>
          <div className="min-h-[300px] bg-[#f0f2eb] p-3">
            {preview?.kind === 'image' ? <img src={preview.src} alt={altText || name || 'Preview'} className="max-h-[480px] w-full rounded-xl object-contain"/> : preview?.kind === 'frame' ? <iframe title="External file preview" src={preview.src} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-presentation" className="h-[420px] w-full rounded-xl border border-[#e3e6dc] bg-white"/> : <div className="grid min-h-[270px] place-items-center text-center"><div><ExternalLink size={26} className="mx-auto text-[#89927a]"/><p className="mt-3 text-sm font-semibold text-[#505747]">Preview belum tersedia</p><p className="mt-1 max-w-xs text-xs leading-5 text-[#92978a]">Sumber ini tidak menyediakan format embed yang dikenali. Pengunjung tetap dapat membuka tautan eksternal.</p></div></div>}
          </div>
          <div className="px-5 py-4"><p className="text-[10px] leading-5 text-[#92978a]">Preview bergantung pada izin akses dan kebijakan embed penyedia. Beberapa sumber mungkin menolak ditampilkan di dalam iframe.</p></div>
        </FloatingCard>
        <FloatingCard className="p-5">
          <div className="flex items-center gap-2 text-[#66764a]"><ShieldCheck size={16}/><span className="text-[10px] font-semibold uppercase tracking-[.15em]">External link safety</span></div>
          <ul className="mt-3 space-y-2 text-xs leading-5 text-[#858a7d]"><li>• Gunakan link HTTPS dari sumber tepercaya.</li><li>• Atur akses file menjadi dapat dilihat oleh publik.</li><li>• Hindari link yang meminta pengunjung memasukkan kata sandi.</li><li>• Preview hanya aktif untuk format dan penyedia yang mendukung embed.</li></ul>
        </FloatingCard>
      </div>
    </div>
  )
}

function AdminDashboard() {
  const [active, setActive] = useState('overview')
  const [user, setUser] = useState(null)
  const [authState, setAuthState] = useState('loading')
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [query, setQuery] = useState('')
  const meta = pageMeta[active] || pageMeta.overview

  useEffect(() => {
    let alive = true
    apiGet('/auth/me').then((payload) => {
      if (!alive) return
      const currentUser = payload?.data?.user || payload?.user || payload?.data || null
      setUser(currentUser)
      const role = currentUser?.platform_role || currentUser?.platformRole
      setAuthState(['admin', 'super_admin'].includes(role) ? 'ready' : 'forbidden')
    }).catch(() => { if (alive) setAuthState('signed-out') })
    return () => { alive = false }
  }, [])

  useEffect(() => {
    if (authState !== 'ready') return
    animate('.admin-enter', { opacity: [0, 1], translateY: [12, 0], duration: 500, ease: 'out(3)' })
  }, [active, authState])

  const filteredNavigation = useMemo(() => navigation.map((group) => ({
    ...group,
    items: group.items.filter((item) => item.label.toLowerCase().includes(query.toLowerCase())),
  })).filter((group) => group.items.length), [query])

  const signIn = () => { window.location.assign(`${getApiBaseUrl().replace(/\/api\/v1$/, '')}/api/v1/auth/google`) }
  const logout = async () => {
    try { await fetch(`${getApiBaseUrl()}/auth/logout`, { method: 'POST', credentials: 'include', headers: { Accept: 'application/json' } }) } finally { window.location.assign('/') }
  }

  if (authState === 'loading') return <div className="grid min-h-screen place-items-center bg-[#f3f4ee]"><div className="flex items-center gap-3 rounded-2xl border border-[#e6e8df] bg-white px-5 py-4 text-sm text-[#73786b] shadow-xl shadow-black/5"><span className="h-2 w-2 animate-pulse rounded-full bg-[#8fa65b]"/>Memeriksa sesi akun...</div></div>

  if (authState === 'forbidden') return (
    <main className="grid min-h-screen place-items-center bg-[#eff1e9] px-5 py-12">
      <FloatingCard className="w-full max-w-md p-8 text-center sm:p-10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-[1.2rem] bg-[#f8e5dc] text-[#a9573c]"><ShieldCheck size={25}/></div>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#92978a]">ACCESS RESTRICTED</p>
        <h1 className="mt-3 text-2xl font-semibold tracking-tight text-[#272b22]">Akun ini belum memiliki akses admin.</h1>
        <p className="mt-3 text-sm leading-6 text-[#858a7d]">Minta Super Admin Rembuk Pemuda untuk memberikan role administrator dan bidang yang sesuai.</p>
        <button onClick={logout} className="mt-7 w-full rounded-xl bg-[#293122] px-5 py-3.5 text-sm font-semibold text-white">Keluar dari akun</button>
        <a href="/" className="mt-5 inline-flex items-center gap-2 text-xs font-semibold text-[#67754f]"><ChevronLeft size={14}/> Kembali ke portal</a>
      </FloatingCard>
    </main>
  )

  if (authState === 'signed-out') return (
    <main className="relative grid min-h-screen place-items-center overflow-hidden bg-[#eff1e9] px-5 py-12">
      <div className="absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#d9f36a]/45 blur-3xl"/><div className="absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-[#f7c8b6]/55 blur-3xl"/>
      <FloatingCard className="admin-enter relative w-full max-w-md p-8 text-center sm:p-10">
        <div className="mx-auto grid h-14 w-14 place-items-center rounded-[1.2rem] bg-[#293122] text-[#d9f36a]"><span className="font-['Space_Grotesk'] text-2xl font-bold">R.</span></div>
        <p className="mt-6 text-[10px] font-semibold uppercase tracking-[.2em] text-[#92978a]">REMBUK PEMUDA / ADMIN</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-[-.06em] text-[#272b22]">Ruang kendali<br/>dimulai dari sini.</h1>
        <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-[#858a7d]">Masuk dengan akun Google yang sudah diberikan akses oleh Super Admin.</p>
        <button onClick={signIn} className="mt-8 flex w-full items-center justify-center gap-3 rounded-xl bg-[#293122] px-5 py-4 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#3a4630]"><GoogleMark/> Lanjutkan dengan Google <ArrowUpRight size={16}/></button>
        <p className="mt-5 text-[10px] leading-5 text-[#a0a397]">Akses dashboard hanya tersedia untuk administrator terverifikasi.</p>
        <a href="/" className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-[#67754f]"><ChevronLeft size={14}/> Kembali ke portal</a>
      </FloatingCard>
    </main>
  )

  return (
    <div className="min-h-screen bg-[#f3f4ee] text-[#292d24]">
      {sidebarOpen && <button aria-label="Tutup menu" onClick={() => setSidebarOpen(false)} className="fixed inset-0 z-40 bg-[#20251b]/30 backdrop-blur-sm lg:hidden"/>}
      <aside className={`fixed inset-y-4 left-4 z-50 flex w-[258px] flex-col rounded-[1.5rem] bg-[#283021] p-4 text-[#f5f5ed] shadow-[0_25px_70px_-30px_rgba(25,31,20,.55)] transition-transform duration-300 lg:translate-x-0 ${sidebarOpen ? 'translate-x-0' : '-translate-x-[115%]'}`}>
        <div className="flex items-center justify-between px-2 pb-7 pt-2">
          <a href="/" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-[14px] bg-[#d9f36a] font-['Space_Grotesk'] text-xl font-bold text-[#283021]">R.</span><span><strong className="block text-sm tracking-tight">rembuk pemuda</strong><small className="mt-0.5 block text-[9px] uppercase tracking-[.2em] text-white/45">MEDIA WORKSPACE</small></span></a>
          <button onClick={() => setSidebarOpen(false)} className="rounded-lg p-2 text-white/50 hover:bg-white/10 lg:hidden"><X size={17}/></button>
        </div>
        <div className="mb-5 flex items-center gap-2 rounded-xl border border-white/10 bg-white/[.06] px-3 py-2.5"><Search size={14} className="text-white/45"/><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Cari menu..." className="w-full bg-transparent text-xs text-white outline-none placeholder:text-white/35"/><Command size={12} className="text-white/30"/></div>
        <nav className="flex-1 space-y-6 overflow-y-auto pr-1">
          {filteredNavigation.map((group) => <div key={group.label}><p className="mb-2 px-3 text-[9px] font-semibold uppercase tracking-[.2em] text-white/35">{group.label}</p><div className="space-y-1">{group.items.map(({ id, label, icon: Icon, count }) => <button key={id} onClick={() => {setActive(id);setSidebarOpen(false)}} className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-xs transition ${active === id ? 'bg-[#d9f36a] font-semibold text-[#293122] shadow-lg shadow-black/10' : 'text-white/65 hover:bg-white/[.08] hover:text-white'}`}><Icon size={16}/><span className="flex-1">{label}</span>{count && <span className={`rounded-md px-1.5 py-1 text-[8px] ${active === id ? 'bg-black/10' : 'bg-white/10'}`}>{count}</span>}</button>)}</div></div>)}
        </nav>
        <div className="mt-5 rounded-2xl border border-white/10 bg-white/[.06] p-3">
          <div className="flex items-center gap-2"><div className="grid h-8 w-8 place-items-center rounded-xl bg-[#d9f36a] text-[10px] font-bold text-[#293122]">{initials(user?.name)}</div><div className="min-w-0 flex-1"><p className="truncate text-[11px] font-semibold">{user?.name || 'Admin'}</p><p className="truncate text-[9px] text-white/45">{user?.email}</p></div><button onClick={logout} title="Keluar" className="rounded-lg p-2 text-white/50 hover:bg-white/10 hover:text-white"><LogOut size={15}/></button></div>
        </div>
        <div className="flex items-center justify-between px-2 pt-4 text-[9px] text-white/35"><span>BUILDING THE NEXT WAVE</span><span>v0.2</span></div>
      </aside>

      <main className="min-h-screen px-4 pb-10 pt-4 sm:px-6 lg:ml-[290px] lg:px-8 xl:px-10">
        <header className="mb-8 flex items-center justify-between gap-3 rounded-[1.25rem] border border-white/80 bg-white/75 px-4 py-3 shadow-[0_12px_35px_-30px_rgba(30,35,25,.35)] backdrop-blur-xl sm:px-5">
          <div className="flex min-w-0 items-center gap-3"><button onClick={() => setSidebarOpen(true)} className="rounded-xl border border-[#e9eae3] p-2.5 lg:hidden"><Menu size={17}/></button><div className="min-w-0"><p className="truncate text-[9px] font-semibold uppercase tracking-[.17em] text-[#9a9e90]">{meta[0]}</p><h1 className="mt-0.5 truncate text-base font-semibold tracking-tight sm:text-lg">{meta[1]}</h1></div></div>
          <div className="flex items-center gap-2 sm:gap-3"><a href="/" className="hidden items-center gap-2 rounded-xl border border-[#e9eae3] px-3 py-2.5 text-[11px] font-semibold text-[#70766a] transition hover:bg-[#f5f6f1] sm:flex">Lihat portal <ArrowUpRight size={13}/></a><button className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#e9eae3] bg-white text-[#6d7463]"><Bell size={16}/><span className="absolute right-2 top-2 h-1.5 w-1.5 rounded-full bg-[#f28a69]"/></button><div className="grid h-10 w-10 place-items-center rounded-xl bg-[#d9f36a] text-xs font-bold text-[#303927]">{initials(user?.name)}</div></div>
        </header>

        <div className="admin-enter mx-auto max-w-[1500px]">
          {active === 'overview' ? (
            <>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><div className="mb-2 inline-flex items-center gap-2 rounded-full border border-[#e2e6d8] bg-white/70 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.15em] text-[#72805b]"><span className="h-1.5 w-1.5 rounded-full bg-[#92ae59]"/> Workspace ready</div><h2 className="text-3xl font-semibold tracking-[-.07em] sm:text-4xl">Halo, {user?.name?.split(' ')[0] || 'Admin'}<span className="text-[#9ba28b]">.</span></h2><p className="mt-2 text-sm text-[#858a7d]">Semua yang terjadi di ruang publikasi, dirangkum di satu tempat.</p></div><button onClick={() => setActive('news')} className="inline-flex items-center gap-2 rounded-xl bg-[#293122] px-4 py-3 text-xs font-semibold text-white shadow-lg shadow-[#293122]/10 transition hover:-translate-y-0.5 hover:bg-[#414c35]"><Plus size={15}/> Buat publikasi</button></div>
              <Overview user={user} onNavigate={setActive}/>
            </>
          ) : active === 'gallery' || active === 'documents' ? (
            <>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[#969b8e]">{meta[0]}</p><h2 className="text-3xl font-semibold tracking-[-.07em] sm:text-4xl">{meta[1]}<span className="text-[#9ba28b]">.</span></h2><p className="mt-2 max-w-xl text-sm text-[#858a7d]">Kelola tautan eksternal dan pratinjau media tanpa mengunggah file ke server Rembuk Pemuda.</p></div><button onClick={() => setActive('overview')} className="inline-flex items-center gap-2 rounded-xl border border-[#e2e5dc] bg-white px-4 py-3 text-xs font-semibold text-[#68725b]"><ChevronLeft size={14}/> Overview</button></div>
              <ExternalMediaWorkspace type={active === 'gallery' ? 'image' : 'document'} user={user}/>
            </>
          ) : (
            <>
              <div className="mb-7 flex flex-wrap items-end justify-between gap-4"><div><p className="mb-2 text-[9px] font-semibold uppercase tracking-[.18em] text-[#969b8e]">{meta[0]}</p><h2 className="text-3xl font-semibold tracking-[-.07em] sm:text-4xl">{meta[1]}<span className="text-[#9ba28b]">.</span></h2><p className="mt-2 max-w-xl text-sm text-[#858a7d]">Kelola ruang komunitas dengan alur kerja yang rapi dan transparan.</p></div><button onClick={() => setActive('overview')} className="inline-flex items-center gap-2 rounded-xl border border-[#e2e5dc] bg-white px-4 py-3 text-xs font-semibold text-[#68725b]"><ChevronLeft size={14}/> Overview</button></div>
              <EmptyModule title={meta[1]} description={active === 'admins' ? 'Super Admin dapat memberikan role administrator dan menetapkan bidang. Akun Google harus sudah terdaftar dan terverifikasi.' : active === 'members' ? 'Kelola status keanggotaan, profil anggota, dan penugasan bidang Rembuk Pemuda.' : active === 'comments' ? 'Tinjau komentar publik, moderasi percakapan, dan jaga ruang diskusi tetap sehat.' : 'Area pengelolaan ini sudah disiapkan. Integrasi endpoint CRUD, upload, dan penyimpanan akan dihubungkan pada tahap backend.'} icon={navigation.flatMap((group) => group.items).find((item) => item.id === active)?.icon || CircleHelp} onBack={() => setActive('overview')}/>
            </>
          )}
        </div>
        <footer className="mx-auto mt-10 flex max-w-[1500px] flex-wrap items-center justify-between gap-2 border-t border-[#e3e5dc] pt-5 text-[9px] uppercase tracking-[.12em] text-[#a0a497]"><span>© 2026 Rembuk Pemuda Media</span><span>Made for people who make things happen.</span></footer>
      </main>
    </div>
  )
}

function GoogleMark() {
  return <svg viewBox="0 0 48 48" aria-hidden="true" className="h-4 w-4"><path fill="#FFC107" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11a9.4 9.4 0 0 1-4.1 6.2v5.1h6.7c3.9-3.6 6-8.8 6-15Z"/><path fill="#FF3D00" d="M24 44c5.5 0 10.1-1.8 13.5-4.9l-6.7-5.1c-1.8 1.2-4.1 2-6.8 2-5.2 0-9.6-3.5-11.2-8.2H5.9v5.3A20 20 0 0 0 24 44Z"/><path fill="#4CAF50" d="M12.8 27.8a12 12 0 0 1 0-7.6v-5.3H5.9a20 20 0 0 0 0 18.2l6.9-5.3Z"/><path fill="#1976D2" d="M24 12.1c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 6.1 29.5 4 24 4A20 20 0 0 0 5.9 14.9l6.9 5.3C14.4 15.6 18.8 12.1 24 12.1Z"/></svg>
}

export default AdminDashboard
