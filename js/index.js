const modalWindow = document.querySelector('.modal');
const buttonModals = document.querySelectorAll('.modal__button');
const modalClose = document.querySelector('.modal__close');

buttonModals.forEach((item) => {
    item.addEventListener('click', () => {
        modalWindow.style.display = 'flex';
    });
});
modalWindow.addEventListener('click', (e) => {
    const isModal = e.target.closest('.modal__iner');

    if (!isModal) {
        modalWindow.style.display = 'none';
    }
});
if (modalClose) {
    modalClose.addEventListener('click', () => {
        modalWindow.style.display = 'none';
    });
}