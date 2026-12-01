import { BookCard } from "@/components/learn/book-card";
import { getBankBooks } from "@/lib/bank-soal";
import { BANK_TARGET } from "@/lib/bank-constants";
import { getSession } from "@/lib/session";

export const metadata = {
  title: "Bank Soal · Mu'rab",
};

export const instant = false;

export default async function BankSoalPage() {
  const session = await getSession();

  if (!session) {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bank Soal</h1>
        <p className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          Sesi kamu habis. Masuk lagi untuk melihat bank soal.
        </p>
      </div>
    );
  }

  let books;
  try {
    books = await getBankBooks(session.user.id);
  } catch {
    return (
      <div className="mx-auto w-full max-w-6xl">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bank Soal</h1>
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-sm font-semibold text-slate-900">Gagal memuat data. Coba lagi</p>
          <p className="mt-1 text-sm text-slate-500">Daftar bank soal belum bisa ditampilkan.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-6xl">
      <header className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Bank Soal</h1>
        <p className="mt-1 text-sm text-slate-600">
          Uji pemahamanmu dengan 100 soal per kitab, terpisah dari latihan tiap sub bab.
        </p>
      </header>
      {books.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center">
          <p className="text-sm font-semibold text-slate-900">Belum ada bank soal</p>
          <p className="mt-1 text-sm text-slate-500">
            Bank soal akan muncul di sini setelah kitab dan soalnya disiapkan.
          </p>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              href={book.bankQuestionCount >= BANK_TARGET ? `/bank-soal/${book.slug}` : undefined}
              pillLabel={`${book.bankQuestionCount} Soal`}
              unitLabel="Soal"
              badgeLabel="UJIAN"
              progressLabel="Soal Dikuasai"
              emptyLabel="Belum ada soal"
            />
          ))}
        </div>
      )}
    </div>
  );
}
