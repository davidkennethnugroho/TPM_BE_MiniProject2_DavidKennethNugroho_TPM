import 'dotenv/config';
import pkg from '@prisma/client';
const { PrismaClient } = pkg;

const prisma = new PrismaClient();

async function main() {
  await prisma.item.deleteMany();
  await prisma.category.deleteMany();

  const anime = await prisma.category.create({ data: { name: 'Anime' } });
  const movie = await prisma.category.create({ data: { name: 'Movie' } });
  const drama = await prisma.category.create({ data: { name: 'Drama' } });

  const items = [
    { title: "Frieren: Beyond Journey's End", genre: 'Fantasy, Adventure', rating: 9.5, categoryId: anime.id },
    { title: 'Spirited Away', genre: 'Fantasy, Adventure', rating: 9.2, categoryId: anime.id },
    { title: 'Attack on Titan', genre: 'Action, Dark Fantasy', rating: 9.4, categoryId: anime.id },
    { title: 'Fullmetal Alchemist: Brotherhood', genre: 'Action, Adventure', rating: 9.6, categoryId: anime.id },
    { title: 'Steins;Gate', genre: 'Sci-Fi, Thriller', rating: 9.3, categoryId: anime.id },
    { title: 'Jujutsu Kaisen', genre: 'Action, Supernatural', rating: 8.7, categoryId: anime.id },
    { title: 'Demon Slayer', genre: 'Action, Fantasy', rating: 8.6, categoryId: anime.id },
    { title: 'Inception', genre: 'Sci-Fi, Thriller', rating: 9.0, categoryId: movie.id },
    { title: 'Interstellar', genre: 'Sci-Fi, Drama', rating: 9.4, categoryId: movie.id },
    { title: 'Parasite', genre: 'Thriller, Drama', rating: 9.3, categoryId: movie.id },
    { title: 'The Dark Knight', genre: 'Action, Crime', rating: 9.5, categoryId: movie.id },
    { title: 'Dune: Part Two', genre: 'Sci-Fi, Adventure', rating: 9.1, categoryId: movie.id },
    { title: 'Oppenheimer', genre: 'Biography, Drama', rating: 8.9, categoryId: movie.id },
    { title: 'Your Name', genre: 'Romance, Fantasy', rating: 9.0, categoryId: movie.id },
    { title: 'Reply 1988', genre: 'Slice of Life, Comedy', rating: 9.5, categoryId: drama.id },
    { title: 'Hospital Playlist', genre: 'Medical, Slice of Life', rating: 9.2, categoryId: drama.id },
    { title: 'Crash Landing on You', genre: 'Romance, Comedy', rating: 8.9, categoryId: drama.id },
    { title: 'Moving', genre: 'Action, Supernatural', rating: 9.0, categoryId: drama.id },
    { title: 'Twenty-Five Twenty-One', genre: 'Romance, Coming of Age', rating: 8.8, categoryId: drama.id },
    { title: 'Signal', genre: 'Crime, Thriller', rating: 9.1, categoryId: drama.id },
    { title: 'My Mister', genre: 'Psychological, Drama', rating: 9.4, categoryId: drama.id }
  ];

  await prisma.item.createMany({ data: items });
  console.log('Seeding selesai: 3 kategori dan 21 data tontonan berhasil dibuat.');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
    process.exit(0);
  });
