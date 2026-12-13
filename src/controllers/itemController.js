import prisma from '../utils/prismaClient.js';
import { sendSuccess } from '../utils/response.js';

export const getAllItems = async (req, res, next) => {
  try {
    const { categoryId } = req.query;
    const where = {};

    if (categoryId && categoryId !== 'ALL') {
      where.categoryId = Number(categoryId);
    }

    const items = await prisma.item.findMany({
      where,
      include: {
        category: {
          select: { id: true, name: true }
        }
      },
      orderBy: { id: 'desc' }
    });

    return sendSuccess(res, 200, 'Berhasil mengambil daftar tontonan', items);
  } catch (err) {
    next(err);
  }
};

export const getItemById = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID tontonan tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    const item = await prisma.item.findUnique({
      where: { id },
      include: {
        category: {
          select: { id: true, name: true }
        }
      }
    });

    if (!item) {
      const err = new Error('Data tontonan tidak ditemukan.');
      err.statusCode = 404;
      return next(err);
    }

    return sendSuccess(res, 200, 'Berhasil mengambil detail tontonan', item);
  } catch (err) {
    next(err);
  }
};

export const createItem = async (req, res, next) => {
  try {
    const { title, genre, rating, categoryId } = req.body;

    const categoryExists = await prisma.category.findUnique({
      where: { id: Number(categoryId) }
    });

    if (!categoryExists) {
      const err = new Error('Kategori yang dipilih tidak ditemukan.');
      err.statusCode = 404;
      return next(err);
    }

    const newItem = await prisma.item.create({
      data: {
        title: title.trim(),
        genre: genre.trim(),
        rating: Number(rating),
        categoryId: Number(categoryId)
      },
      include: {
        category: {
          select: { id: true, name: true }
        }
      }
    });

    return sendSuccess(res, 201, 'Tontonan berhasil ditambahkan', newItem);
  } catch (err) {
    next(err);
  }
};

export const updateItem = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID tontonan tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    const { title, genre, rating, categoryId } = req.body;

    const categoryExists = await prisma.category.findUnique({
      where: { id: Number(categoryId) }
    });

    if (!categoryExists) {
      const err = new Error('Kategori yang dipilih tidak ditemukan.');
      err.statusCode = 404;
      return next(err);
    }

    const updatedItem = await prisma.item.update({
      where: { id },
      data: {
        title: title.trim(),
        genre: genre.trim(),
        rating: Number(rating),
        categoryId: Number(categoryId)
      },
      include: {
        category: {
          select: { id: true, name: true }
        }
      }
    });

    return sendSuccess(res, 200, 'Tontonan berhasil diperbarui', updatedItem);
  } catch (err) {
    next(err);
  }
};

export const deleteItem = async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    if (Number.isNaN(id)) {
      const err = new Error('ID tontonan tidak valid.');
      err.statusCode = 400;
      return next(err);
    }

    await prisma.item.delete({
      where: { id }
    });

    return res.status(204).send();
  } catch (err) {
    next(err);
  }
};
