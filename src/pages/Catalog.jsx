import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate, useParams } from 'react-router-dom'
import { Search } from 'lucide-react'
import { rupiah, getStored } from '../data/store'
import ProductCard from '../components/ProductCard'
import { Logo } from '../components/Layout'
export default function Catalog({ products, onAdd }) {
  const params = new URLSearchParams(window.location.search)
  const [query,setQuery]=useState(params.get('q')||'')
  const [category,setCategory]=useState(params.get('category')||'Semua')
  const [sort,setSort]=useState('featured')
  const categories=['Semua','Furniture','Elektronik','Kamar Tidur','Ruang Makan']
  const filtered=useMemo(()=>{ let x=products.filter(p=>(category==='Semua'||p.category===category)&&(`${p.name} ${p.category}`.toLowerCase().includes(query.toLowerCase()))); if(sort==='low') x=[...x].sort((a,b)=>a.price-b.price); if(sort==='high') x=[...x].sort((a,b)=>b.price-a.price); return x },[products,query,category,sort])
  return <main className="bg-slate-50/60 py-10"><div className="container-app"><div className="mb-8"><p className="text-xs font-bold text-[#0466c8]">KOLEKSI GEMILANG</p><h1 className="mt-2 font-heading text-3xl font-extrabold text-[#001845]">Katalog Produk</h1></div><div className="mb-6 flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-sm md:flex-row"><div className="flex flex-1 items-center rounded-xl border border-slate-200 px-3"><Search size={18} className="text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} className="w-full px-3 py-3 text-sm outline-none" placeholder="Cari produk atau kategori..."/></div><select value={category} onChange={e=>setCategory(e.target.value)} className="input md:w-48">{categories.map(c=><option key={c}>{c}</option>)}</select><select value={sort} onChange={e=>setSort(e.target.value)} className="input md:w-48"><option value="featured">Unggulan</option><option value="low">Harga Terendah</option><option value="high">Harga Tertinggi</option></select></div><p className="mb-4 text-sm text-slate-500">{filtered.length} produk ditemukan</p><div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{filtered.map(p=><ProductCard key={p.id} product={p} onAdd={onAdd}/>)}</div>{filtered.length===0&&<div className="card py-16 text-center"><Search className="mx-auto text-slate-300" size={40}/><p className="mt-3 font-semibold">Produk tidak ditemukan</p></div>}</div></main>
}


