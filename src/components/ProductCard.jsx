import { Link } from 'react-router-dom'
import { ShoppingCart, Star } from 'lucide-react'
import { rupiah } from '../data/store'
export default function ProductCard({ product, onAdd }) {
  return <article className="card group overflow-hidden">
    <Link to={`/product/${product.id}`} className="relative block h-56 overflow-hidden bg-slate-100"><img src={product.image} alt={product.name} className="h-full w-full object-cover transition duration-500 group-hover:scale-105"/><span className="absolute left-3 top-3 rounded-full bg-[#0466c8] px-3 py-1 text-[11px] font-bold text-white">{product.badge}</span></Link>
    <div className="p-5"><p className="text-xs font-semibold text-[#0466c8]">{product.category}</p><Link to={`/product/${product.id}`}><h3 className="mt-2 min-h-12 font-heading text-[15px] font-bold leading-6 text-[#001845] group-hover:text-[#0466c8]">{product.name}</h3></Link><div className="mt-3 flex items-center gap-1 text-xs"><Star size={14} fill="#f59e0b" className="text-amber-500"/><b>{product.rating}</b><span className="text-slate-400">· Stok {product.stock}</span></div><div className="mt-4 flex items-end justify-between gap-2"><div><p className="text-xs text-slate-400 line-through">{rupiah(product.oldPrice)}</p><p className="mt-1 font-heading text-lg font-extrabold text-[#023e7d]">{rupiah(product.price)}</p></div><button onClick={()=>onAdd(product)} className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-[#0466c8] text-white transition hover:bg-[#023e7d]" aria-label={`Tambah ${product.name}`}><ShoppingCart size={19}/></button></div></div>
  </article>
}


