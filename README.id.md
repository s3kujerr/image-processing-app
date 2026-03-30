> Versi Bahasa Indonesia | [English version](README.md)

<div align="center">
  <img src="public/cypmen-mark.svg" alt="Cypmen Mark" width="92" height="92" />
  <h1>Cypmen</h1>
  <p><strong>Modular Digital Image Processing Lab</strong></p>
  <p>Belajar, eksperimen, dan eksplorasi pengolahan citra digital langsung dari browser tanpa backend.</p>

  [![Next.js](https://img.shields.io/badge/Next.js-16.1.6-black?logo=next.js)](https://nextjs.org/)
  [![React](https://img.shields.io/badge/React-19.2.3-61dafb?logo=react)](https://react.dev/)
  [![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://typescriptlang.org/)
  [![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-38bdf8?logo=tailwindcss)](https://tailwindcss.com/)
</div>

---

## Daftar Isi

1. [Ringkasan](#ringkasan)
2. [Kenapa Cypmen](#kenapa-cypmen)
3. [Modul yang Tersedia](#modul-yang-tersedia)
4. [Galeri Modul](#galeri-modul)
5. [Teknologi](#teknologi)
6. [Struktur Proyek](#struktur-proyek)
7. [Jalankan di Lokal](#jalankan-di-lokal)
8. [Build dan Deployment](#build-dan-deployment)
9. [Privasi dan Catatan](#privasi-dan-catatan)
10. [Pembuat](#pembuat)

---

## Ringkasan

Cypmen adalah aplikasi web untuk praktik Pemrosesan Citra Digital (PCD) yang fokus pada pengalaman hands-on.
Semua proses dilakukan di sisi klien (Canvas API + TypeScript), jadi gambar tidak perlu dikirim ke server.

Singkatnya:

- Cocok untuk belajar konsep PCD dari dasar sampai lanjutan.
- Setiap modul bisa dipakai langsung dengan hasil visual.
- Hasil pemrosesan bisa diunduh dengan cepat.

---

## Kenapa Cypmen

- Praktis untuk kuliah, tugas, dan eksplorasi algoritma.
- UI interaktif sehingga perubahan parameter langsung terlihat.
- Arsitektur modular, mudah dikembangkan per fitur.
- Mendukung use-case klasik (filter, histogram, morfologi) dan modern (AI detection, OCR).

---

## Modul yang Tersedia

| Modul | Rute | Fungsi Utama |
| --- | --- | --- |
| Steganografi | `/steganography` | LSB encode/decode, watermark, steganalysis |
| Pertanian AI | `/agriculture` | COCO-SSD, object counting, Hough circle, template matching |
| OCR Dokumen | `/document-scanner` | Ekstraksi teks dari gambar dengan Tesseract |
| Enhancement | `/enhancement` | Analisis kualitas dan rekomendasi peningkatan |
| Forensik Citra | `/forensics` | ELA, blur map, noise analysis, EXIF |
| Histogram | `/histogram` | Histogram RGB/luminance dan equalization |
| Color Space | `/color-space` | Konversi mode warna (RGB, HSL, CMYK, dll.) |
| Edge Detection | `/edge-detection` | Sobel, Prewitt, Laplacian, Roberts, Harris, Canny |
| Filters | `/filters` | Konvolusi kernel 3x3, median filter |
| Morphology | `/morphology` | Erosi, dilasi, opening, closing, gradient |
| FFT | `/fft` | Analisis domain frekuensi dan masking |
| Transforms | `/transforms` | Resize, rotate, flip, crop, shear, translate |

---

## Galeri Modul

### Beranda (Hero)

![Beranda Hero Cypmen](./docs/readme-images/Screenshot%202026-03-30%20101945.png)

### Navigasi Modul Kategori Tools

![Navigasi Tools](./docs/readme-images/Screenshot%202026-03-30%20102053.png)

### Navigasi Modul Kategori Processing

![Navigasi Processing](./docs/readme-images/Screenshot%202026-03-30%20102045.png)

### Modul Steganografi (Watermark)

![Modul Steganografi Watermark](./docs/readme-images/Screenshot%202026-03-30%20102459.png)

### Modul Pertanian AI (AI Detection)

![Modul Pertanian AI Detection](./docs/readme-images/Screenshot%202026-03-30%20102637.png)

### Modul Edge Detection

![Modul Edge Detection](./docs/readme-images/Screenshot%202026-03-30%20102856.png)

### Grid Modul (Tampilan 1)

![Grid Modul Tampilan 1](./docs/readme-images/Screenshot%202026-03-30%20102027.png)

### Grid Modul (Tampilan 2)

![Grid Modul Tampilan 2](./docs/readme-images/Screenshot%202026-03-30%20102012.png)

---

## Teknologi

| Teknologi | Peran |
| --- | --- |
| Next.js 16 | Framework React dan routing |
| React 19 | UI dan state management berbasis komponen |
| TypeScript 5 | Type safety untuk logic pemrosesan |
| Tailwind CSS v4 | Styling modern dan konsisten |
| TensorFlow.js + COCO-SSD | Deteksi objek (modul AI) |
| Tesseract.js | OCR di browser |

> Algoritma pemrosesan inti ditulis dalam TypeScript murni berbasis Canvas API.

---

## Struktur Proyek

```text
src/
  app/          -> Halaman per modul (App Router)
  features/     -> Domain logic per modul (lib, hooks, ui)
  shared/       -> Komponen reusable + i18n
public/
  examples/     -> Dataset contoh gambar
  models/       -> Model AI untuk deteksi objek
```

---

## Jalankan di Lokal

```bash
npm install
npm run dev
```

Buka http://localhost:3000

Jika PowerShell menolak `npm` karena execution policy, jalankan:

```bash
npm.cmd run dev
```

---

## Build dan Deployment

```bash
npm run build
npm run start
```

Deploy cepat ke Vercel:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

---

## Privasi dan Catatan

- Pemrosesan default dilakukan di browser.
- Tidak ada backend wajib untuk penggunaan normal.
- Performa bergantung pada ukuran gambar dan spesifikasi perangkat.

---

## Pembuat

**KEVAN ALTAF AVANZA**  
Pemrosesan Citra Digital - 2026
