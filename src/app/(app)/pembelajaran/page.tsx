import { BookCard } from "@/components/learn/book-card";
import { getBooks } from "@/lib/learn";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Bab Nahwu · Mu'rab",
};

export const instant = false;

export default async function PembelajaranPage() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bab Nahwu</h1>
        <p className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Sesi kamu habis. Masuk lagi untuk melihat daftar kitab.
        </p>
      </div>
    );
  }

  let books;
  try {
    books = await getBooks(session.user.id);
  } catch {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bab Nahwu</h1>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">Gagal memuat data. Coba lagi</p>
          <p className="mt-1 text-sm text-slate-500">Daftar kitab belum bisa ditampilkan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bab Nahwu</h1>
        <p className="mt-1 text-sm text-slate-600">
          Pilih kitab untuk melihat daftar sub bab dan latihan i&apos;rab.
        </p>
      </header>
      {books.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-900">Belum ada kitab pada halaman ini</p>
          <p className="mt-1 text-sm text-slate-500">
            Kitab akan muncul di sini setelah materi pembelajaran disiapkan.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {books.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      )}
    </div>
  );
}
