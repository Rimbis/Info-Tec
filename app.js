const carrusel = document.querySelector(".carrusel");
const cuerpo = carrusel.querySelector(".cuerpoCarrusel");
const contPuntos = carrusel.querySelector(".puntos");
const total = cuerpo.children.length;
let actual = 0, timer;
for (let i = 0; i < total; i++) {
    const b = document.createElement("button");
    b.className = "punto";
    b.setAttribute("aria-label", "Ir a la imagen " + (i + 1));
    b.addEventListener("click", () => { ir(i); reiniciar() });
    contPuntos.appendChild(b);
}
function ir(n) {
    actual = (n + total) % total;
    cuerpo.style.transform = `translateX(-${actual * 100}%)`;
    contPuntos.querySelectorAll(".punto").forEach((p, i) => p.classList.toggle("activo", i === actual));
}
function reiniciar() { clearInterval(timer); timer = setInterval(() => ir(actual + 1), 4000) }
carrusel.querySelector(".prev").addEventListener("click", () => { ir(actual - 1); reiniciar() });
carrusel.querySelector(".next").addEventListener("click", () => { ir(actual + 1); reiniciar() });
carrusel.addEventListener("mouseenter", () => clearInterval(timer));
carrusel.addEventListener("mouseleave", reiniciar);
ir(0); reiniciar();

document.addEventListener("DOMContentLoaded", () => {

    const articlesEspecialidades = document.querySelectorAll(".especialidades article");

    articlesEspecialidades.forEach(article => {
        const h3 = article.querySelector("h3");
        
        //aclaramos donde tiene que estar el "ver más"

        const bloques = [];
        Array.from(article.children).forEach(el => {
            if (el === h3) return;
            if (el.tagName === "P" || bloques.length === 0) bloques.push([el]);
            else bloques[bloques.length - 1].push(el);
        });

        const bloquesVisibles = 1;
        if (bloques.length <= bloquesVisibles) return;

        const ocultos = bloques.slice(bloquesVisibles).flat();
        ocultos.forEach(el => el.hidden = true);

        const btnVerMas = document.createElement("button");
        btnVerMas.type = "button";
        btnVerMas.className = "btn-desplegar";
        btnVerMas.textContent = "Ver más información";
        btnVerMas.setAttribute("aria-expanded", "false");

        btnVerMas.addEventListener("click", () => {
            const expandido = btnVerMas.getAttribute("aria-expanded") !== "true";
            ocultos.forEach(el => el.hidden = !expandido);
            btnVerMas.setAttribute("aria-expanded", String(expandido));
            btnVerMas.textContent = expandido ? "Ver menos" : "Ver más información";
        });

        article.appendChild(btnVerMas);
    });

    const galerias = document.querySelectorAll(".fotos-egresados");

    galerias.forEach(galeria => {
        const fotos = galeria.querySelectorAll("img");
        const limiteFotos = 2;

        if (fotos.length > limiteFotos) {
            fotos.forEach((img, idx) => {
                if (idx >= limiteFotos) img.style.display = "none";
            });

            const btnFotos = document.createElement("button");
            btnFotos.type = "button";
            btnFotos.className = "btn-desplegar";
            btnFotos.innerText = "Ver más fotos";

            btnFotos.addEventListener("click", () => {
                const expandido = btnFotos.classList.toggle("activo");
                fotos.forEach((img, idx) => {
                    if (idx >= limiteFotos) img.style.display = expandido ? "block" : "none";
                });
                btnFotos.innerText = expandido ? "Ver menos fotos" : "Ver más fotos";
            });

            galeria.after(btnFotos);
        }
    });
});