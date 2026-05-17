// ── Read More Modal ──────────────────────────────
const btnReadMore  = document.getElementById('btn-read-more');
const modalOverlay = document.getElementById('modal-overlay');
const closeModal   = document.getElementById('close-modal');

// Buka modal
btnReadMore.addEventListener('click', () => {
    modalOverlay.classList.add('show-modal');
    document.body.style.overflow = 'hidden';
});

// Tutup modal
function tutupModal() {
    modalOverlay.classList.remove('show-modal');
    document.body.style.overflow = '';
}

closeModal.addEventListener('click', tutupModal);

// Klik di luar kotak modal = tutup
modalOverlay.addEventListener('click', (e) => {
    if (e.target === modalOverlay) tutupModal();
});

// Tekan Escape = tutup
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') tutupModal();
});