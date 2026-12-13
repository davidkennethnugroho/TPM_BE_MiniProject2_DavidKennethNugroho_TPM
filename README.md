# CineVault — Mini Project 2 Back End

Aplikasi pencatat tontonan pribadi (Anime, Movie, Drama) berbasis Client-Server menggunakan Express.js, MySQL, dan Prisma ORM.

## Cara Menjalankan
1. Salin `.env.example` menjadi `.env` dan sesuaikan `DATABASE_URL`.
2. Jalankan `npm install`.
3. Jalankan `npx prisma migrate dev --name init`.
4. Jalankan `npm run seed` untuk mengisi data awal (3 kategori & 21 data tontonan).
5. Jalankan `npm run dev` dan buka `http://localhost:3000`.
