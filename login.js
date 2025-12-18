function openLogin() {
    document.querySelector('.login-panel').classList.add('active');
    document.querySelector('.overlay').classList.add('active');
}

function closeLogin() {
    document.querySelector('.login-panel').classList.remove('active');
    document.querySelector('.overlay').classList.remove('active');
}
