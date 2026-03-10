// app/products/loading.tsx
export default function Loading() {
  return (
    <div className="flex flex-col gap-4 p-10">
      <h2 className="text-xl font-bold animate-pulse">Memuat Produk...</h2>
      <div className="grid grid-cols-3 gap-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-40 bg-gray-200 rounded-lg animate-pulse" />
        ))}
      </div>
    </div>
  );
}