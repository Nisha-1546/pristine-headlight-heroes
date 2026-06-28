document.addEventListener('DOMContentLoaded', () => {
  /* ---- Tab switching ---- */
  const tabs = document.querySelectorAll('.booking-tab');
  const panels = document.querySelectorAll('.booking-panel');

  function activateTab(targetId) {
    tabs.forEach((t) => t.classList.toggle('active', t.dataset.target === targetId));
    panels.forEach((p) => p.classList.toggle('active', p.id === targetId));
    history.replaceState(null, '', '#' + targetId);
  }

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => activateTab(tab.dataset.target));
  });

  // Open correct tab based on hash on load
  const hash = window.location.hash.replace('#', '');
  if (hash === 'quote' || hash === 'schedule') {
    activateTab(hash);
  }

  /* ---- Photo upload preview ---- */
  const fileInput = document.getElementById('photo-upload');
  const previewWrap = document.getElementById('upload-previews');
  const uploadZoneText = document.getElementById('upload-zone-text');
  let selectedFiles = [];

  function renderPreviews() {
    previewWrap.innerHTML = '';
    selectedFiles.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const item = document.createElement('div');
        item.className = 'upload-preview-item';
        item.innerHTML = `<img src="${e.target.result}" alt="Uploaded headlight photo ${index + 1}"><button type="button" aria-label="Remove photo">&times;</button>`;
        item.querySelector('button').addEventListener('click', () => {
          selectedFiles.splice(index, 1);
          renderPreviews();
        });
        previewWrap.appendChild(item);
      };
      reader.readAsDataURL(file);
    });
    if (uploadZoneText) {
      uploadZoneText.textContent = selectedFiles.length
        ? `${selectedFiles.length} photo${selectedFiles.length > 1 ? 's' : ''} selected — tap to add more`
        : 'Tap to upload photos of your headlights';
    }
  }

  if (fileInput) {
    fileInput.addEventListener('change', (e) => {
      const newFiles = Array.from(e.target.files || []);
      selectedFiles = selectedFiles.concat(newFiles).slice(0, 6);
      renderPreviews();
      fileInput.value = '';
    });
  }

  const dropZone = document.getElementById('upload-zone');
  if (dropZone) {
    ['dragenter', 'dragover'].forEach((evt) =>
      dropZone.addEventListener(evt, (e) => { e.preventDefault(); dropZone.classList.add('drag-over'); })
    );
    ['dragleave', 'drop'].forEach((evt) =>
      dropZone.addEventListener(evt, (e) => { e.preventDefault(); dropZone.classList.remove('drag-over'); })
    );
    dropZone.addEventListener('drop', (e) => {
      const dropped = Array.from(e.dataTransfer.files || []).filter((f) => f.type.startsWith('image/'));
      selectedFiles = selectedFiles.concat(dropped).slice(0, 6);
      renderPreviews();
    });
  }

  /* ---- Quote form submission (Formspree) ---- */
  const quoteForm = document.getElementById('quote-form');
  if (quoteForm) {
    quoteForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const submitBtn = quoteForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      submitBtn.textContent = 'Sending...';
      submitBtn.disabled = true;

      const formData = new FormData(quoteForm);
      // Attach selected photos manually since the hidden file input may be empty (drag/drop path)
      formData.delete('photos');
      selectedFiles.forEach((file, i) => formData.append(`photo_${i + 1}`, file));

      try {
        const response = await fetch(quoteForm.action, {
          method: 'POST',
          body: formData,
          headers: { Accept: 'application/json' }
        });
        if (response.ok) {
          quoteForm.style.display = 'none';
          document.getElementById('quote-success').classList.add('active');
        } else {
          alert('Something went wrong sending your request. Please call us at (555) 555-0123 or try again.');
          submitBtn.textContent = originalText;
          submitBtn.disabled = false;
        }
      } catch (err) {
        alert('Something went wrong sending your request. Please call us at (555) 555-0123 or try again.');
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
      }
    });
  }
});
