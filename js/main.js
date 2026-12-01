const cartButton = document.querySelector('#cart-button');
const modal = document.querySelector('.modal');
const close = document.querySelector('.close');

const buttonAuth = document.querySelector('.button-auth');
const modalAuth = document.querySelector('.modal-auth');
const closeAuth = document.querySelector('.close-auth');
const logInForm = document.querySelector('#logInForm');
const loginInput = document.querySelector('#login');
const userName = document.querySelector('.user-name');
const buttonOut = document.querySelector('.button-out');

let login = localStorage.getItem('gloDelivery');

const toggleModal = () => {
    modal.classList.toggle('is-open');
};

const toggleModalAuth = () => {
    loginInput.style.border = '';
    modalAuth.classList.toggle('is-open');
};

const authorized = () => {
    const logOut = () => {
        login = null;
        localStorage.removeItem('gloDelivery');
        buttonAuth.style.display = '';
        userName.style.display = '';
        buttonOut.style.display = '';
        userName.textContent = '';
        logInForm.reset();
        buttonOut.removeEventListener('click', logOut);
        checkAuth();
    };

    userName.textContent = login;
    buttonAuth.style.display = 'none';
    userName.style.display = 'inline';
    buttonOut.style.display = 'flex';
    buttonOut.addEventListener('click', logOut);
};

const notAuthorized = () => {
    const logIn = (event) => {
        event.preventDefault();

        if (loginInput.value.trim()) {
            login = loginInput.value.trim();
            localStorage.setItem('gloDelivery', login);
            toggleModalAuth();
            buttonAuth.removeEventListener('click', toggleModalAuth);
            closeAuth.removeEventListener('click', toggleModalAuth);
            logInForm.removeEventListener('submit', logIn);
            logInForm.reset();
            checkAuth();
        } else {
            loginInput.style.border = '2px solid red';
            loginInput.value = '';
        }
    };

    buttonAuth.addEventListener('click', toggleModalAuth);
    closeAuth.addEventListener('click', toggleModalAuth);
    logInForm.addEventListener('submit', logIn);
};

const checkAuth = () => {
    if (login) {
        authorized();
    } else {
        notAuthorized();
    }
};

loginInput.addEventListener('input', () => {
    loginInput.style.border = '';
});

modalAuth.addEventListener('click', (event) => {
    if (event.target.classList.contains('is-open')) {
        toggleModalAuth();
    }
});

cartButton.addEventListener('click', toggleModal);
close.addEventListener('click', toggleModal);

checkAuth();
