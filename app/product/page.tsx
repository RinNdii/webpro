// app/product/page.tsx
import prisma from '../../lib/prisma'; // Sesuaikan path jika error, atau gunakan '@/lib/prisma'

export const dynamic = 'force-dynamic';

export default async function ProductsPage() {
  // Bikin delay buatan 2 detik biar efek Loading UI kelihatan
  await new Promise((resolve) => setTimeout(resolve, 2000));

  // Mengambil data dari SQLite / database
  const products = await prisma.product.findMany();

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h1>📦 Daftar Produk</h1>
      
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', marginTop: '1rem' }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: '1px solid #ccc', padding: '1rem', borderRadius: '8px', minWidth: '200px' }}>
            <h3>{product.name}</h3>
            <p>Harga: Rp {product.price}</p>
            <p>Stok: {product.stock}</p>
            <p style={{ fontSize: '0.8rem', color: 'gray' }}>Deskripsi: {product.description || 'Tidak ada deskripsi'}</p>
          </div>
        ))}
      </div>
    </div>
  );
}