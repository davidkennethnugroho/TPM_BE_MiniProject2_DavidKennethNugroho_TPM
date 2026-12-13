import {
  fetchCategories,
  fetchItems,
  fetchItemById,
  createItemAPI,
  updateItemAPI,
  deleteItemAPI
} from './api.js';
import { validateForm } from './helpers.js';
import {
  renderCategoryOptions,
  renderTable,
  renderErrors,
  showStatus,
  hideStatus
} from './render.js';

const form = document.querySelector('#watch-form');
const formTitle = document.querySelector('#form-title');
const itemIdInput = document.querySelector('#item-id');
const categoryInput = document.querySelector('#category');
const titleInput = document.querySelector('#title');
const genreInput = document.querySelector('#genre');
const ratingInput = document.querySelector('#rating');
const submitBtn = document.querySelector('#submit-btn');
const cancelBtn = document.querySelector('#cancel-btn');
const filterSelect = document.querySelector('#filter-category');
const tbody = document.querySelector('#watch-tbody');

const refreshUI = async () => {
  try {
    showStatus('Memuat daftar tontonan...');
    const currentFilter = filterSelect.value;
    const data = await fetchItems(currentFilter);
    renderTable(data, tbody);
    hideStatus();
  } catch (err) {
    showStatus(err.message || 'Gagal memuat data dari server.', true);
  }
};

const resetFormMode = () => {
  form.reset();
  itemIdInput.value = '';
  formTitle.textContent = 'Tambah Tontonan';
  submitBtn.textContent = 'Simpan';
  cancelBtn.classList.add('hidden');
  renderErrors({});
};

form.addEventListener('submit', async (e) => {
  e.preventDefault();

  const payload = {
    categoryId: Number(categoryInput.value),
    title: titleInput.value.trim(),
    genre: genreInput.value.trim(),
    rating: Number(ratingInput.value)
  };

  const { isValid, errors } = validateForm(payload);
  renderErrors(errors);
  if (!isValid) return;

  try {
    showStatus('Menyimpan data ke database...');
    submitBtn.disabled = true;

    const editId = Number(itemIdInput.value);
    if (editId) {
      await updateItemAPI(editId, payload);
    } else {
      await createItemAPI(payload);
    }

    resetFormMode();
    await refreshUI();
  } catch (err) {
    showStatus(err.message, true);
  } finally {
    submitBtn.disabled = false;
  }
});

tbody.addEventListener('click', async (e) => {
  const id = Number(e.target.dataset.id);
  if (!id) return;

  if (e.target.classList.contains('btn-edit')) {
    try {
      showStatus('Mengambil detail data...');
      const item = await fetchItemById(id);
      if (!item) return;

      itemIdInput.value = item.id;
      categoryInput.value = item.categoryId;
      titleInput.value = item.title;
      genreInput.value = item.genre;
      ratingInput.value = item.rating;

      formTitle.textContent = 'Edit Tontonan';
      submitBtn.textContent = 'Update';
      cancelBtn.classList.remove('hidden');
      renderErrors({});
      hideStatus();
    } catch (err) {
      showStatus(err.message, true);
    }
  }

  if (e.target.classList.contains('btn-delete')) {
    try {
      showStatus('Menghapus data dari database...');
      await deleteItemAPI(id);
      await refreshUI();
    } catch (err) {
      showStatus(err.message, true);
    }
  }
});

cancelBtn.addEventListener('click', resetFormMode);
filterSelect.addEventListener('change', refreshUI);

const initApp = async () => {
  try {
    showStatus('Menghubungkan ke server...');
    const categories = await fetchCategories();
    renderCategoryOptions(categories, categoryInput, filterSelect);
    await refreshUI();
  } catch (err) {
    showStatus('Gagal terhubung ke backend. Pastikan server Express berjalan.', true);
  }
};

initApp();
