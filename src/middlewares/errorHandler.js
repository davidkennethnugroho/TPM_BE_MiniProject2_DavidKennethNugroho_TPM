export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || 500;
  let message = err.message || 'Internal Server Error';

  if (err.code === 'P2025') {
    statusCode = 404;
    message = 'Data tidak ditemukan di database.';
  } else if (err.code === 'P2002') {
    statusCode = 400;
    message = 'Data duplikat sudah terdaftar.';
  } else if (err.code === 'P2003') {
    statusCode = 400;
    message = 'Relasi foreign key tidak valid atau data masih digunakan.';
  }

  res.status(statusCode).json({
    success: false,
    message
  });
};
