import { useState } from 'react'
import { Link, NavLink, useNavigate } from 'react-router-dom'
import { CircleUserRound, MapPin, Menu, Phone, Search, ShoppingCart, Sofa } from 'lucide-react'
export function Logo({ light = false }) {
  return <Link to="/" className="flex items-center gap-2">
    <span className={`grid h-10 w-10 place-items-center rounded-xl ${light ? 'bg-white text-[#0466c8]' : 'bg-[#0466c8] text-white'}`}><Sofa size={22} /></span>
    <div className="leading-tight"><p className={`font-heading text-lg font-extrabold ${light ? 'text-white' : 'text-[#001845]'}`}>Gemilang</p><p className={`text-[10px] font-bold tracking-[.22em] ${light ? 'text-blue-200' : 'text-[#0466c8]'}`}>MEUBEL & ELECTRONIC</p></div>
  </Link>
}

export function Header({ cartCount }) {
  const [open, setOpen] = useState(false)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const submit = (e) => { e.prevent.preventDefault(); navigate(`/catalog?q=${encodeURIComponent(query)}`); setOpen(false) }
  const nav = [['Beranda', '/'], ['Tentang Kami', '/about'], ['Katalog', '/catalog'], ['Kontak', '/contact']]
  return <>
    <div className="bg-[#001845] text-xs text-white"><div className="container-app flex h-9 items-center justify-between"><span className="hidden sm:block">Gratis konsultasi & pengiriman khusus area toko</span><div className="ml-auto flex gap-5"><span className="flex items-center gap-1"><Phone size={12}/> Hubungi toko</span></div></div></div>
    <header className="sticky top-0 z-40 border-b border-slate-100 bg-white/95 backdrop-blur">
      <div className="container-app flex h-20 items-center gap-5">
        <Logo />
        <button onClick={() => setOpen(!open)} className="ml-auto rounded-lg p-2 md:hidden" aria-label="Menu"><Menu /></button>
        <nav className="hidden items-center gap-7 md:flex">{nav.map(([n,p]) => <NavLink key={p} to={p} className={({isActive}) => `text-sm font-semibold ${isActive ? 'text-[#0466c8]' : 'text-[#33415c] hover:text-[#0466c8]'}`}>{n}</NavLink>)}</nav>
        <form onSubmit={submit} className="ml-auto hidden max-w-xs flex-1 lg:flex"><div className="flex w-full items-center rounded-xl border border-slate-200 px-3"><Search size={17} className="text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Cari produk..." className="w-full px-3 py-2.5 text-sm outline-none"/></div></form>
        <div className="hidden items-center gap-1 sm:flex"><Link to="/account" className="rounded-xl p-2.5 text-[#33415c] hover:bg-slate-50" aria-label="Akun"><CircleUserRound size={22}/></Link><Link to="/cart" className="relative rounded-xl p-2.5 text-[#33415c] hover:bg-slate-50" aria-label="Keranjang"><ShoppingCart size={22}/>{cartCount > 0 && <span className="absolute right-0 top-0 grid h-5 min-w-5 place-items-center rounded-full bg-[#0466c8] px-1 text-[10px] font-bold text-white">{cartCount}</span>}</Link></div>
      </div>
      {open && <div className="border-t bg-white p-4 md:hidden"><nav className="flex flex-col gap-1">{nav.map(([n,p]) => <NavLink key={p} to={p} onClick={()=>setOpen(false)} className="rounded-lg px-3 py-3 text-sm font-semibold">{n}</NavLink>)}<Link to="/cart" onClick={()=>setOpen(false)} className="flex gap-2 rounded-lg px-3 py-3 text-sm font-semibold"><ShoppingCart size={18}/> Keranjang ({cartCount})</Link></nav></div>}
    </header>
  </>
}

export function Footer() {
  return <footer className="mt-20 bg-[#001233] text-slate-300"><div className="container-app grid gap-10 py-14 md:grid-cols-4"><div><Logo light/><p className="mt-5 max-w-xs text-sm leading-7 text-slate-400">Mitra terpercaya untuk furnitur rumah dan peralatan elektronik berkualitas sejak 1998.</p></div><div><h3 className="mb-5 font-heading text-sm text-white">Menu</h3><div className="flex flex-col gap-3 text-sm">{[['Tentang Kami','/about'],['Katalog','/catalog'],['Hubungi Kami','/contact'],['Riwayat Pesanan','/account']].map(([n,p])=><Link key={p} to={p} className="hover:text-white">{n}</Link>)}</div></div><div><h3 className="mb-5 font-heading text-sm text-white">Layanan</h3><div className="flex flex-col gap-3 text-sm"><span>Pengiriman</span><span>Garansi Produk</span><span>Konfirmasi Pembayaran</span><span>Konsultasi Interior</span></div></div><div><h3 className="mb-5 font-heading text-sm text-white">Hubungi Kami</h3><div className="space-y-4 text-sm"><p className="flex gap-3"><MapPin size={18}/> Gemilang Meubel & Electronic</p><p className="flex gap-3"><Phone size={18}/> Hubungi toko via WhatsApp</p><div className="flex gap-3 pt-2"><a href="https://www.instagram.com/gemilang_meubel/" target="_blank" rel="noreferrer" aria-label="Instagram" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold">IG</a><a href="https://web.facebook.com/gemilangmeubelbali/" target="_blank" rel="noreferrer" aria-label="Facebook" className="grid h-9 w-9 place-items-center rounded-full bg-white/10 text-xs font-bold">FB</a></div></div></div></div><div className="border-t border-white/10"><div className="container-app flex flex-col justify-between gap-3 py-5 text-xs text-slate-500 sm:flex-row"><span>© 2026 Gemilang Meubel & Electronic</span><span>Pembayaran gateway siap diintegrasikan</span></div></div></footer>
}

function ProductCard({ product, onAdd }) {
  return <article className="card group overflow-hidden">
    <Link to={`/product/${product.id}`} className="relative block h-56 overflow-hidden bg-slate-100"><img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-[#0466c8] px-3 py-1 text-[11px] font-bold text-white">{product.badge}</span></Link>
    <div className="p-5"><p className="text-xs font-semibold text-[#0466c8]">{product.category}</p><Link to={`/product/${product.id}`}><h3 className="mt-2 min-h-12 font-heading text-[15px] font-bold leading-6 text-[#001845] group-hover:text-[#0466c8]">{product.name}</h3></Link><div className="mt-3 flex items-center gap-1 text-xs"><Star size={14} fill="#f59e0b" className="text-amber-500"/><b>{product.rating}</b><span className="text-slate-400">· Stok {product.stock}</span></div><div className="mt-4 flex items-end justify-between gap-2"><div><p className="text-xs text-slate-400 line-through">{rupiah(product.oldPrice)}</p><p className="mt-1 font-heading text-lg font-extrabold text-[#023e7d]">{rupiah(product.price)}</p></div><button onClick={()=>onAdd(product)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0466c8] text-white transition hover:bg-[#023e7d]" aria-label={`Tambah ${product.name}`}><ShoppingCart size={19}/></button></div></div>
  </article>
}


