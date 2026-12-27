const openForm = document.getElementById('openForm');
const closeForm = document.getElementById('closeForm');
const overlay = document.getElementById('overlay');

openForm.addEventListener('click', () => overlay.classList.add('open'));
closeForm.addEventListener('click', () => overlay.classList.remove('open'));
overlay.addEventListener('click', (e) => {
    if (e.target === overlay) overlay.classList.remove('open');
});
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') overlay.classList.remove('open');
});
