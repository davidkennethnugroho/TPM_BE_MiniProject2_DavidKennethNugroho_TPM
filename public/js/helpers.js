export const validateForm = ({ categoryId, title, genre, rating }) => {
  const errors = {};

  if (!categoryId) {
    errors.category = 'Pilih salah satu kategori.';
  }

  if (!title || title.trim().length < 2) {
    errors.title = 'Judul wajib diisi (minimal 2 karakter).';
  }

  if (!genre || genre.trim() === '') {
    errors.genre = 'Genre wajib diisi.';
  }

  const numRating = Number(rating);
  if (!rating || Number.isNaN(numRating) || numRating < 1 || numRating > 10) {
    errors.rating = 'Rating harus angka antara 1 sampai 10.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};
