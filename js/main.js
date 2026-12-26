document.addEventListener("DOMContentLoaded", () => {
    // Cargar Header
    fetch("components/header.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("header-placeholder").innerHTML = html;
            marcarPaginaActiva();
        })
        .catch(err => console.error("Error cargando el header:", err));

    // Cargar Footer
    fetch("components/footer.html")
        .then(res => res.text())
        .then(html => {
            document.getElementById("footer-placeholder").innerHTML = html;
        })
        .catch(err => console.error("Error cargando el footer:", err));
});

function marcarPaginaActiva() {
    const paginaActual = window.location.pathname.split("/").pop() || "index.html";
    const enlaces = document.querySelectorAll(".nav-links a");

    enlaces.forEach(enlace => {
        if (enlace.getAttribute("href") === paginaActual) {
            enlace.classList.add("activo");
        }
    });
}

// Inicializar todos los carruseles de fichas de ejemplares
document.addEventListener('DOMContentLoaded', () => {
  const carruseles = document.querySelectorAll('.carrusel-ficha');

  carruseles.forEach((carrusel) => {
    const slides = carrusel.querySelectorAll('.slide');
    const btnPrev = carrusel.querySelector('.prev');
    const btnNext = carrusel.querySelector('.next');
    const contenedorPuntos = carrusel.querySelector('.carrusel-puntos');
    let indiceActual = 0;

    if (slides.length <= 1) {
      btnPrev.style.display = 'none';
      btnNext.style.display = 'none';
      return;
    }

    // Crear un punto por cada foto
    slides.forEach((_, i) => {
      const punto = document.createElement('button');
      punto.classList.add('carrusel-punto');
      if (i === 0) punto.classList.add('activo');
      punto.setAttribute('aria-label', `Ver foto ${i + 1}`);
      punto.addEventListener('click', () => mostrarSlide(i));
      contenedorPuntos.appendChild(punto);
    });

    const puntos = contenedorPuntos.querySelectorAll('.carrusel-punto');

    function mostrarSlide(nuevoIndice) {
      slides[indiceActual].classList.remove('activa');
      puntos[indiceActual].classList.remove('activo');

      indiceActual = (nuevoIndice + slides.length) % slides.length;

      slides[indiceActual].classList.add('activa');
      puntos[indiceActual].classList.add('activo');
    }

    btnPrev.addEventListener('click', () => mostrarSlide(indiceActual - 1));
    btnNext.addEventListener('click', () => mostrarSlide(indiceActual + 1));
  });
});

// Abrir/cerrar menú hamburguesa en móvil (funciona con header cargado por fetch)
document.addEventListener('click', (e) => {
  const btnMenu = e.target.closest('.menu-toggle');
  if (btnMenu) {
    const navContenedor = document.querySelector('.nav-contenedor');
    if(navContenedor){
      const abierto = navContenedor.classList.toggle('abierto');
      btnMenu.setAttribute('aria-expanded', abierto);
      btnMenu.textContent = abierto ? '✕' : '☰';
    }
  }
});