# Asrama 3.8 - Website Kenangan Kelas 7 IDN Boarding School

Website galeri kenang-kenangan Kelas 7 Asrama 3.8 IDN Boarding School. Dibangun dengan **Next.js** dan **Firebase**.

## 🚀 Cara Menjalankan Secara Lokal

### Prasyarat
- Node.js versi 18 atau lebih baru ([download](https://nodejs.org/))
- npm (sudah termasuk dengan Node.js)

### Langkah-langkah

```bash
# 1. Masuk ke folder project
cd asrama-38

# 2. Install dependencies
npm install

# 3. Jalankan development server
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser.

## 📦 Membuild untuk Production (Static Export)

```bash
npm run export
```

Perintah ini akan menghasilkan folder `out/` yang berisi file HTML, CSS, JavaScript, dan aset statis lainnya yang siap di-deploy.

## 🚀 Deploy ke GitHub Pages

### Persiapan

1. **Push project ke GitHub repository** (contoh: `username/asrama-38`)

2. **Set repository secret** (Settings → Secrets and variables → Actions):
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`

3. **Deploy dengan GitHub Actions**:
   
   Buat file `.github/workflows/deploy.yml` dengan konten berikut:
   
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   permissions:
     contents: read
     pages: write
     id-token: write

   concurrency:
     group: "pages"
     cancel-in-progress: true

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       environment:
         name: github-pages
         url: ${{ steps.deployment.outputs.page_url }}

       steps:
         - name: Checkout
           uses: actions/checkout@v4

         - name: Setup Node.js
           uses: actions/setup-node@v4
           with:
             node-version: 20

         - name: Install dependencies
           run: npm ci

         - name: Build static site
           run: npm run export
           env:
             NEXT_PUBLIC_BASE_PATH: /${{ github.event.repository.name }}
             NEXT_PUBLIC_SITE_URL: https://${{ github.repository_owner }}.github.io/${{ github.event.repository.name }}
             NEXT_PUBLIC_FIREBASE_API_KEY: ${{ secrets.NEXT_PUBLIC_FIREBASE_API_KEY }}
             NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN: ${{ secrets.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN }}
             NEXT_PUBLIC_FIREBASE_PROJECT_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_PROJECT_ID }}
             NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET: ${{ secrets.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET }}
             NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID }}
             NEXT_PUBLIC_FIREBASE_APP_ID: ${{ secrets.NEXT_PUBLIC_FIREBASE_APP_ID }}

         - name: Setup Pages
           uses: actions/configure-pages@v4

         - name: Upload artifact
           uses: actions/upload-pages-artifact@v3
           with:
             path: ./out

         - name: Deploy to GitHub Pages
           id: deployment
           uses: actions/deploy-pages@v4
   ```

4. **Aktifkan GitHub Pages**:
   - Buka Settings → Pages
   - Source: pilih **GitHub Actions**

5. **Push** ke branch `main`:
   ```bash
   git add .
   git commit -m "Deploy to GitHub Pages"
   git push origin main
   ```

6. Website akan otomatis ter-deploy ke `https://username.github.io/asrama-38/`

### ⚠️ Catatan Penting
- **Folder `out/`** adalah folder yang akan di-deploy (jangan di-commit, sudah di-.gitignore)
- Pastikan semua environment variable Firebase sudah diisi di GitHub Secrets
- Untuk custom domain, atur di Settings → Pages → Custom domain

## 🛠️ Cara Update Website

1. Lakukan perubahan kode secara lokal
2. Test dengan `npm run dev`
3. Commit dan push ke GitHub
4. GitHub Actions akan otomatis membuild dan mendeploy ulang

## 🔧 Fitur yang Didukung

| Fitur | Status |
|-------|--------|
| Galeri Foto | ✅ Berfungsi |
| Folder/Album | ✅ Berfungsi |
| Fullscreen Viewer | ✅ Berfungsi |
| Download Foto | ✅ Berfungsi |
| Animasi | ✅ Berfungsi |
| Responsive Design | ✅ Berfungsi |
| Firebase (data & auth) | ✅ Client-side |
| Upload Media | ✅ Via Firebase |
| Mode Admin | ✅ Via Firebase Auth |
| Edit Konten | ✅ Via localStorage & Firebase |

## 📁 Struktur Folder

```
asrama-38/
├── out/              # Hasil build (siap deploy)
├── public/           # Aset statis
├── src/
│   ├── app/          # Next.js App Router pages
│   ├── components/   # React komponen
│   ├── contexts/     # React contexts
│   ├── hooks/        # Custom hooks
│   ├── lib/          # Firebase config
│   ├── services/     # API services
│   ├── types/        # TypeScript types
│   └── utils/        # Utility functions
├── next.config.mjs   # Next.js config (static export)
├── package.json
└── README.md
```

## 📄 Lisensi

© 2024 Keluarga 3.8 IDN Boarding School
