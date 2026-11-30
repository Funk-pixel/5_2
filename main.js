'use strict';
const buttonAuth = document.querySelector('.button-auth');
const buttonOut = document.querySelector('.button-out');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const passwordInput = document.querySelector('#password');
const authInputs = [loginInput, passwordInput];
const userName = document.querySelector('.user-name');
const cartButton = document.querySelector('#cart-button');
const key = 'deliveryFoodLogin';
let login = localStorage.getItem(key) || '';

function renderAuth() {
    const authorized = Boolean(login);
    buttonAuth.style.display = authorized ? 'none' : 'flex';
    buttonOut.style.display = authorized ? 'flex' : 'none';
    userName.style.display = authorized ? 'inline' : 'none';
    userName.textContent = login;
    cartButton.style.display = authorized ? 'flex' : 'none';
}
function clearErrors() {
    authInputs.forEach(input => {
        input.classList.remove('login-error');
        input.removeAttribute('aria-invalid');
    });
}
function openModal() {
    clearErrors();
    modalAuth.classList.add('is-open');
    window.disableScroll();
    loginInput.focus();
}
function closeModal() {
    if (!modalAuth.classList.contains('is-open')) return;
    modalAuth.classList.remove('is-open');
    clearErrors();
    window.enableScroll();
}
function logIn(event) {
    event.preventDefault();
    const value = loginInput.value.trim();
    let firstInvalid = null;
    authInputs.forEach(input => {
        const invalid = !input.value.trim();
        input.classList.toggle('login-error', invalid);
        if (invalid) {
            input.setAttribute('aria-invalid', 'true');
            if (!firstInvalid) firstInvalid = input;
        } else {
            input.removeAttribute('aria-invalid');
        }
    });
    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }
    login = value;
    localStorage.setItem(key, login);
    closeModal();
    logInForm.reset();
    renderAuth();
}
function logOut() {
    login = '';
    localStorage.removeItem(key);
    logInForm.reset();
    closeModal();
    renderAuth();
}
buttonAuth.addEventListener('click', openModal);
closeAuth.addEventListener('click', closeModal);
logInForm.addEventListener('submit', logIn);
buttonOut.addEventListener('click', logOut);
authInputs.forEach(input => {
    input.addEventListener('input', () => {
        if (input.value.trim()) {
            input.classList.remove('login-error');
            input.removeAttribute('aria-invalid');
        }
    });
});
modalAuth.addEventListener('click', event => {
    if (event.target === modalAuth) closeModal();
});
renderAuth();
