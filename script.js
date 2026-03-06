let searchForm = document.querySelector('.search-form');
let loginForm = document.querySelector('.login-form');
let menuBtn = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');
let sidebar = document.querySelector('.sidebar');

document.querySelector('#search-btn').onclick = () => {
    searchForm.classList.toggle('active');
    loginForm.classList.remove('active');
    if(navbar) navbar.classList.remove('active');
};

document.querySelector('#login-btn').onclick = () => {
    loginForm.classList.toggle('active');
    searchForm.classList.remove('active');
    if(navbar) navbar.classList.remove('active');
};

if(menuBtn){
    menuBtn.onclick = () => {
        if(navbar) navbar.classList.toggle('active');
        searchForm.classList.remove('active');
        loginForm.classList.remove('active');
        // Toggle sidebar for mobile
        sidebar.classList.toggle('active');
    };
}

// Close forms when clicking outside (optional)
window.onscroll = () => {
    searchForm.classList.remove('active');
    loginForm.classList.remove('active');
    if(navbar) navbar.classList.remove('active');
    sidebar.classList.remove('active');
};