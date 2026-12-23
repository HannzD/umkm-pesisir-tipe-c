/* ==========================================================================
   UMKM Pesisir — Perilaku interaktif (JavaScript native)
   Fitur: pencarian, filter kategori, reset, dan validasi formulir minat.
   ========================================================================== */
(() => {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Pencarian, filter kategori, reset, dan pesan tanpa hasil
     ------------------------------------------------------------------------ */
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');
  const filterSelect = document.getElementById('filter-kategori');
  const resetButton = document.getElementById('reset-filter');
  const emptyResetButton = document.getElementById('empty-reset');
  const productGrid = document.getElementById('product-grid');
  const emptyState = document.getElementById('empty-state');
  const resultStatus = document.getElementById('result-status');
  const cards = Array.from(document.querySelectorAll('.product-card'));

  if (searchInput && filterSelect && productGrid && emptyState && resultStatus) {
    const totalProducts = cards.length;
    const categoryLabels = {
      semua: 'Semua',
      camilan: 'Camilan',
      bumbu: 'Bumbu'
    };

    const normalize = (text) =>
      String(text)
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, ' ')
        .trim();

    // Teks yang dapat dicari diambil dari nama, deskripsi, dan kategori pada kartu.
    cards.forEach((card) => {
      const name = card.querySelector('.product-name')?.textContent ?? '';
      const description = card.querySelector('.product-desc')?.textContent ?? '';
      const category = card.querySelector('.badge')?.textContent ?? '';
      card.dataset.search = normalize(`${name} ${description} ${category}`);
    });

    const applyCatalogFilter = () => {
      const rawQuery = searchInput.value.trim();
      const query = normalize(rawQuery);
      const activeFilter = filterSelect.value;
      let visibleCount = 0;

      cards.forEach((card) => {
        const matchesFilter = activeFilter === 'semua' || card.dataset.category === activeFilter;
        const matchesQuery = query === '' || card.dataset.search.includes(query);
        const visible = matchesFilter && matchesQuery;
        card.hidden = !visible;
        if (visible) {
          visibleCount += 1;
        }
      });

      const noResults = visibleCount === 0;
      productGrid.hidden = noResults;
      emptyState.hidden = !noResults;

      const criteria = [];
      if (activeFilter !== 'semua') {
        criteria.push(`kategori ${categoryLabels[activeFilter] ?? activeFilter}`);
      }
      if (rawQuery !== '') {
        criteria.push(`kata kunci "${rawQuery}"`);
      }

      let message = noResults
        ? 'Tidak ada produk yang cocok'
        : `Menampilkan ${visibleCount} dari ${totalProducts} produk`;
      if (criteria.length > 0) {
        message += ` untuk ${criteria.join(' dan ')}`;
      }
      resultStatus.textContent = `${message}.`;

      if (searchClear) {
        searchClear.hidden = rawQuery === '';
      }
    };

    const resetCatalog = () => {
      searchInput.value = '';
      filterSelect.value = 'semua';
      applyCatalogFilter();
      searchInput.focus();
    };

    searchInput.addEventListener('input', applyCatalogFilter);

    // Tombol Esc bawaan input type="search" memicu event "search".
    searchInput.addEventListener('search', applyCatalogFilter);

    searchInput.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && searchInput.value !== '') {
        searchInput.value = '';
        applyCatalogFilter();
      }
    });

    if (searchClear) {
      searchClear.addEventListener('click', () => {
        searchInput.value = '';
        applyCatalogFilter();
        searchInput.focus();
      });
    }

    filterSelect.addEventListener('change', applyCatalogFilter);

    if (resetButton) {
      resetButton.addEventListener('click', resetCatalog);
    }

    if (emptyResetButton) {
      emptyResetButton.addEventListener('click', resetCatalog);
    }

    // Kondisi awal: tampilkan seluruh kartu.
    applyCatalogFilter();
  }

  /* ------------------------------------------------------------------------
     2. Validasi formulir minat dan umpan balik berhasil
     ------------------------------------------------------------------------ */
  const form = document.getElementById('interest-form');
  const formAlert = document.getElementById('form-alert');
  const successPanel = document.getElementById('form-success');
  const successTitle = document.getElementById('success-title');
  const successText = document.getElementById('success-text');
  const successNew = document.getElementById('success-new');

  if (form && successPanel) {
    const fields = {
      nama: {
        input: document.getElementById('nama'),
        error: document.getElementById('nama-error'),
        validate(value) {
          const name = value.trim();
          if (name === '') return 'Nama wajib diisi.';
          if (name.length < 3) return 'Nama minimal 3 karakter.';
          return '';
        }
      },
      email: {
        input: document.getElementById('email'),
        error: document.getElementById('email-error'),
        validate(value) {
          const email = value.trim();
          if (email === '') return 'Email wajib diisi.';
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
            return 'Format email belum valid. Contoh: nama@email.com.';
          }
          return '';
        }
      },
      topik: {
        input: document.getElementById('topik'),
        error: document.getElementById('topik-error'),
        validate(value) {
          if (value === '') return 'Pilih salah satu topik terlebih dahulu.';
          return '';
        }
      },
      pesan: {
        input: document.getElementById('pesan'),
        error: document.getElementById('pesan-error'),
        validate(value) {
          const message = value.trim();
          if (message === '') return 'Pesan wajib diisi.';
          if (message.length < 10) return 'Pesan terlalu singkat. Tuliskan minimal 10 karakter.';
          return '';
        }
      }
    };

    const fieldNames = Object.keys(fields);
    const touched = new Set();
    let submitAttempted = false;

    const setFieldError = (name, message) => {
      const { input, error } = fields[name];
      const wrapper = input.closest('.field');
      if (error) {
        error.textContent = message;
      }
      wrapper?.classList.toggle('has-error', message !== '');
      if (message !== '') {
        input.setAttribute('aria-invalid', 'true');
      } else {
        input.removeAttribute('aria-invalid');
      }
    };

    const validateField = (name) => {
      const { input, validate } = fields[name];
      const message = validate(input.value);
      setFieldError(name, message);
      return message === '';
    };

    const clearFormState = () => {
      touched.clear();
      submitAttempted = false;
      fieldNames.forEach((name) => setFieldError(name, ''));
      if (formAlert) {
        formAlert.textContent = '';
        formAlert.hidden = true;
      }
    };

    const hideAlertWhenAllValid = () => {
      if (!formAlert || !submitAttempted) return;
      const allValid = fieldNames.every((name) => fields[name].input.getAttribute('aria-invalid') !== 'true');
      if (allValid) {
        formAlert.textContent = '';
        formAlert.hidden = true;
      }
    };

    fieldNames.forEach((name) => {
      const { input } = fields[name];
      if (!input) return;

      input.addEventListener('blur', () => {
        touched.add(name);
        validateField(name);
        hideAlertWhenAllValid();
      });

      const liveEvent = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(liveEvent, () => {
        if (liveEvent === 'change') {
          touched.add(name);
        }
        if (touched.has(name) || submitAttempted) {
          validateField(name);
          hideAlertWhenAllValid();
        }
      });
    });

    form.addEventListener('submit', (event) => {
      event.preventDefault();
      submitAttempted = true;
      fieldNames.forEach((name) => touched.add(name));

      let firstInvalid = null;
      let invalidCount = 0;
      fieldNames.forEach((name) => {
        const valid = validateField(name);
        if (!valid) {
          invalidCount += 1;
          if (!firstInvalid) {
            firstInvalid = fields[name].input;
          }
        }
      });

      if (firstInvalid) {
        if (formAlert) {
          formAlert.textContent = `Formulir belum dapat dikirim. Periksa kembali ${invalidCount} kolom yang ditandai.`;
          formAlert.hidden = false;
        }
        firstInvalid.focus();
        return;
      }

      if (formAlert) {
        formAlert.textContent = '';
        formAlert.hidden = true;
      }

      // Data valid: tampilkan umpan balik berhasil (tanpa mengirim ke server).
      const nama = fields.nama.input.value.trim();
      const email = fields.email.input.value.trim();
      const topicSelect = fields.topik.input;
      const topicLabel = topicSelect.options[topicSelect.selectedIndex]?.textContent.trim() ?? topicSelect.value;

      if (successTitle) {
        successTitle.textContent = `Terima kasih, ${nama}!`;
      }
      if (successText) {
        successText.textContent =
          `Pertanyaan Anda dengan topik "${topicLabel}" sudah tercatat. Balasan akan dikirim ke ${email}.`;
      }

      form.reset();
      clearFormState();
      form.hidden = true;
      successPanel.hidden = false;
      successPanel.focus({ preventScroll: true });
      successPanel.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    if (successNew) {
      successNew.addEventListener('click', () => {
        successPanel.hidden = true;
        form.hidden = false;
        clearFormState();
        fields.nama.input.focus();
      });
    }
  }

  /* ------------------------------------------------------------------------
     3. Tahun pada footer
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('tahun');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
