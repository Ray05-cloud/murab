# Mu'rab

Platform belajar nahwu dan i'rab berbasis Next.js App Router.

## Stack

- Next.js 16.4.6, React 19.3.0, TypeScript strict
- Tailwind CSS 4.3.3, shadcn/ui (base-nova), Lucide
- Drizzle ORM + Neon PostgreSQL (Fase 0B)
- Better Auth (Fase 0C)

## Jalankan

```bash
npm install
npm run dev
```

Buka http://localhost:3000.

## Deploy

- Production: https://murab.vercel.app
- Repo: https://github.com/Ray05-cloud/murab (`master` = production branch)
- Auto-deploy aktif: setiap `git push` ke `master` membangun ulang production.
- Manual: `vercel --prod`.


## Verifikasi

```bash
npx tsc --noEmit
npm run lint
npm run build
```

## ENV

Lihat `.env.example`. Salin ke `.env.local` dan isi nilainya sebelum Fase 0B. Jangan commit `.env.local`.
