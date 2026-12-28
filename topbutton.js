// setup.js

function loadComponent(id, file) {
    const targetElement = document.getElementById(id);
    if (!targetElement) return Promise.resolve();

    return fetch(file)
        .then(response => {
            if (response.ok) return response.text();
            throw new Error('Fehler beim Laden von ' + file);
        })
        .then(data => {
            targetElement.innerHTML = data;

            if (id === 'topbutton-placeholder') {
                initScrollToTop();
            }

            if (window.lucide) {
                lucide.createIcons();
            }
        })
        .catch(error => console.error(error));
}

document.addEventListener("DOMContentLoaded", () => {
    loadComponent('topbutton-placeholder', 'topbutton.html');

    if (window.lucide) {
        lucide.createIcons();
    }
});

function initScrollToTop() {
    const topBtn = document.getElementById("backToTop");

    if (!topBtn) return;

    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            topBtn.style.display = "flex";
        } else {
            topBtn.style.display = "none";
        }
    };

    topBtn.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });
}