export const initialProducts = [
  { id: 1, name: 'Sofa L Minimalis Oslo', category: 'Furniture', price: 4899000, oldPrice: 5299000, stock: 8, rating: 4.9, image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=900&q=85', badge: 'Bestseller', desc: 'Sofa ruang tamu modern dengan sandaran empuk, kain premium, dan rangka kayu berkualitas.', specs: ['Dimensi: 220 x 90 x 78 cm', 'Material: Fabric premium', 'Rangka: Kayu solid', 'Garansi: 1 tahun'] },
  { id: 2, name: 'Kulkas Inverter 2 Pintu 350L', category: 'Elektronik', price: 4799000, oldPrice: 4999000, stock: 12, rating: 4.8, image: 'https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg?auto=compress&cs=tinysrgb&w=900', badge: 'Hemart', desc: 'Kulkas hemat energi dengan pendinginan stabil dan teknologi inverter yang bertenaga namun tenang.', specs: ['Kapasitas: 350 Liter', 'Teknologi: Digital Inverter', 'No Frost', 'Garansi: 5 tahun kompresor'] },
  { id: 3, name: 'Tempat Tidur Kayu King Size', category: 'Kamar Tidur', price: 3599000, oldPrice: 3899000, stock: 5, rating: 4.7, image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=85', badge: 'Pilihan', desc: 'Tempat tidur elegan berbahan kayu solid dengan desain minimalis dan konstruksi kokoh.', specs: ['Ukuran: 180 x 200 cm', 'Material: Kayu mahoni', 'Finishing: Duco satin', 'Termasuk headboard'] },
  { id: 4, name: 'Smart TV 55 Inch 4K UHD', category: 'Elektronik', price: 5499000, oldPrice: 5999000, stock: 10, rating: 4.9, image: 'https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=900&q=85', badge: 'Baru', desc: 'Televisi pintar resolusi 4K dengan warna tajam, suara imersif, dan akses aplikasi favorit.', specs: ['Ukuran: 55 inch', 'Resolusi: 3840 x 2160', 'Smart OS', 'Port HDMI: 3'] },
  { id: 5, name: 'Meja Makan 4 Kursi Nordic', category: 'Ruang Makan', price: 3299000, oldPrice: 3599000, stock: 7, rating: 4.6, image: 'https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=85', badge: 'Promo', desc: 'Set meja makan bergaya Nordic yang hangat dan fungsional untuk keluarga modern.', specs: ['Kapasitas: 4 orang', 'Meja: Kayu MDF finishing veneer', 'Kursi: Busa & fabric', 'Garansi: 1 tahun'] },
  { id: 6, name: 'Mesin Cuci Front Loading 9KG', category: 'Elektronik', price: 3999000, oldPrice: 4299000, stock: 9, rating: 4.8, image: 'https://images.unsplash.com/photo-1626806819282-2c1dc01a5e0c?auto=format&fit=crop&w=900&q=85', badge: 'Terlaris', desc: 'Mesin cuci hemat air dan listrik dengan siklus pencucian lengkap untuk pakaian keluarga.', specs: ['Kapasitas: 9 kg', 'Tipe: Front loading', 'RPM: 1400', 'Motor: Inverter'] },
  { id: 7, name: 'Lemari Pakaian 3 Pintu', category: 'Kamar Tidur', price: 2799000, oldPrice: 2999000, stock: 6, rating: 4.5, image: 'https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=85', badge: 'Stok terbatas', desc: 'Lemari pakaian luas dengan pintu geser, rak tersembunyi, dan desain bersih.', specs: ['Dimensi: 180 x 55 x 210 cm', 'Material: Papan particle board', 'Pintu: Geser', 'Kunci: 1 set'] },
  { id: 8, name: 'Rak TV Floating Modern', category: 'Furniture', price: 1899000, oldPrice: 2199000, stock: 15, rating: 4.7, image: 'https://images.unsplash.com/photo-1594026112284-02bb6f3352fe?auto=format&fit=crop&w=900&q=85', badge: 'Bestseller', desc: 'Rak TV dengan laci penyimpanan tersembunyi dan estetika minimalis untuk ruang keluarga.', specs: ['Dimensi: 160 x 40 x 35 cm', 'Material: MDF premium', 'Finishing: Melamin', 'Load capacity: 30 kg'] },
]

export const rupiah = (n) => new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(n)
export const getStored = (key, fallback) => {
  try {
    const stored = JSON.parse(localStorage.getItem(key)) ?? fallback
    if (key === 'gm_products' && Array.isArray(stored)) {
      return stored.map((product) => product.id === 2
        ? { ...product, image: 'https://images.pexels.com/photos/2343467/pexels-photo-2343467.jpeg?auto=compress&cs=tinysrgb&w=900' }
        : product)
    }
    return stored
  } catch {
    return fallback
  }
}
