// app/products/error.tsx
'use client';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="p-10 text-center">
      <h2 className="text-red-500 font-bold italic">Gagal memuat data produk!</h2>
      <p className="text-sm text-gray-500 mb-4">{error.message}</p>
      <button 
        onClick={() => reset()}
        className="px-4 py-2 bg-blue-500 text-white rounded"
      >
        Coba Lagi
      </button>
    </div>
  );
}