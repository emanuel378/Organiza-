// Espera 2,5 segundos e remove a splash
window.addEventListener("load", () => {
    setTimeout(() => {
        document.querySelector(".splash").classList.add("hidden");
    }, 2500);
});


