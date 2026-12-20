# TP15 Frontend (React + Vite)

## Jalankan di laptop

```bash
npm install
npm run dev
```

Buka http://localhost:5173 (backend harus jalan di http://localhost:3001).

## Production (Vercel)

- Framework: Vite
- Environment variable: `VITE_API_URL` = alamat backend Render (pakai `https://`)
- `VITE_API_URL` dibaca saat **build**, jadi kalau nilainya diubah, redeploy dulu.
- `vercel.json` mengarahkan semua alamat ke `index.html` supaya refresh di `/login` tidak 404.
