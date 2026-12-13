export const validateCategory = (req, res, next) => {
  const { name } = req.body;
  if (!name || typeof name !== 'string' || name.trim().length < 2) {
    const err = new Error('Nama kategori wajib diisi (minimal 2 karakter).');
    err.statusCode = 400;
    return next(err);
  }
  next();
};

export const validateItem = (req, res, next) => {
  const { title, genre, rating, categoryId } = req.body;
  const errors = [];

  if (!categoryId || Number.isNaN(Number(categoryId))) {
    errors.push('categoryId wajib berupa angka ID kategori yang valid.');
  }
  if (!title || typeof title !== 'string' || title.trim().length < 2) {
    errors.push('title wajib diisi (minimal 2 karakter).');
  }
  if (!genre || typeof genre !== 'string' || genre.trim() === '') {
    errors.push('genre wajib diisi.');
  }
  const numRating = Number(rating);
  if (rating === undefined || Number.isNaN(numRating) || numRating < 1 || numRating > 10) {
    errors.push('rating harus berupa angka antara 1 sampai 10.');
  }

  if (errors.length > 0) {
    const err = new Error(errors.join(' '));
    err.statusCode = 400;
    return next(err);
  }

  next();
};
