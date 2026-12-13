import prisma from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';

export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await prisma.category.findMany({
      include: { items: true },
      orderBy: { id: 'asc' }
    });
    return sendSuccess(res, 200, 'Berhasil mengambil daftar kategori', categories);
  } catch (err) {
    next(err);
  }
};

export const getCategoryById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID kategori tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    const category = await prisma.category.findUnique({
      where: { id },
      include: { items: true }
    });

    if (!category) {
      const err = new Error('Kategori tidak ditemukan.');
      err.statusCode = 404;
      return next(err);
    }

    return sendSuccess(res, 200, 'Berhasil mengambil detail kategori', category);
  } catch (err) {
    next(err);
  }
};

export const createCategory = async (req, res, next) => {
  try {
    const category = await prisma.category.create({
      data: { name: req.body.name.trim() }
    });
    return sendSuccess(res, 201, 'Kategori berhasil ditambahkan', category);
  } catch (err) {
    next(err);
  }
};

export const updateCategory = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID kategori tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    const category = await prisma.category.update({
      where: { id },
      data: { name: req.body.name.trim() }
    });
    return sendSuccess(res, 200, 'Kategori berhasil diperbarui', category);
  } catch (err) {
    next(err);
  }
};

export const deleteCategory = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID kategori tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    await prisma.category.delete({ where: { id } });
    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
