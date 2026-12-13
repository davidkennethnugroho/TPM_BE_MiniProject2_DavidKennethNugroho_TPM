export const renderCategoryOptions = (categories, formSelectEl, filterSelectEl) => {
  formSelectEl.innerHTML = '<option value="">-- Pilih Kategori --</option>';
  filterSelectEl.innerHTML = '<option value="ALL">Semua Kategori</option>';

  categories.forEach(({ id, name }) => {
    const optForm = document.createElement('option');
    optForm.value = id;
    optForm.textContent = name;
    formSelectEl.appendChild(optForm);

    const optFilter = document.createElement('option');
    optFilter.value = id;
    optFilter.textContent = name;
    filterSelectEl.appendChild(optFilter);
  });
};

export const renderTable = (items, tbodyEl) => {
  tbodyEl.innerHTML = '';

  if (items.length === 0) {
    const row = document.createElement('tr');
    const cell = document.createElement('td');
    cell.colSpan = 5;
    cell.textContent = 'Belum ada data tontonan.';
    row.appendChild(cell);
    tbodyEl.appendChild(row);
    return;
  }

  items.forEach(({ id, category, title, genre, rating }) => {
    const tr = document.createElement('tr');

    const tdCategory = document.createElement('td');
    tdCategory.textContent = category?.name || '-';

    const tdTitle = document.createElement('td');
    tdTitle.textContent = title;

    const tdGenre = document.createElement('td');
    tdGenre.textContent = genre;

    const tdRating = document.createElement('td');
    tdRating.textContent = `${rating} / 10`;

    const tdAction = document.createElement('td');

    const editBtn = document.createElement('button');
    editBtn.textContent = 'Edit';
    editBtn.className = 'btn-edit';
    editBtn.dataset.id = id;

    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Hapus';
    deleteBtn.className = 'btn-delete';
    deleteBtn.dataset.id = id;

    tdAction.append(editBtn, deleteBtn);
    tr.append(tdCategory, tdTitle, tdGenre, tdRating, tdAction);
    tbodyEl.appendChild(tr);
  });
};

export const renderErrors = (errors) => {
  document.querySelector('#error-category').textContent = errors.category || '';
  document.querySelector('#error-title').textContent = errors.title || '';
  document.querySelector('#error-genre').textContent = errors.genre || '';
  document.querySelector('#error-rating').textContent = errors.rating || '';
};

export const showStatus = (message, isError = false) => {
  const statusEl = document.querySelector('#status-text');
  statusEl.textContent = message;
  statusEl.classList.remove('hidden', 'error');

  if (isError) {
    statusEl.classList.add('error');
  }
};

export const hideStatus = () => {
  document.querySelector('#status-text').classList.add('hidden');
};
