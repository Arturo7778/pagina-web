/**
 * ==========================================
 *  ENVIAR COTIZACIÓN POR WHATSAPP
 * ==========================================
 */
function enviarWhatsapp() {
  const nombre = document.getElementById("nombre").value;
  const telefonoCliente = document.getElementById("telefono").value;
  const correo = document.getElementById("correo").value;
  const servicio = document.getElementById("servicio").value;
  const area = document.getElementById("area").value;
  const descripcion = document.getElementById("descripcion").value;

  const mensaje = `Hola, deseo solicitar una cotización.\n\n👤 Nombre: ${nombre}\n📱 Teléfono: ${telefonoCliente}\n📧 Correo: ${correo}\n🏗️ Servicio: ${servicio}\n📐 Área: ${area} m²\n📝 Descripción:\n${descripcion}`;

  const numeroEmpresa = "51925825465";
  const url = `https://wa.me/${numeroEmpresa}?text=${encodeURIComponent(mensaje)}`;

  window.open(url, "_blank");
}


/**
 * ==========================================
 *  NAVBAR: EFECTO AL HACER SCROLL
 * ==========================================
 */
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 50) {
    navbar.classList.add("scrolled");
  } else {
    navbar.classList.remove("scrolled");
  }
});


/**
 * ==========================================
 *  ANIMACIONES DE APARICIÓN (REVEAL)
 * ==========================================
 */
const reveals = document.querySelectorAll(".reveal");

function mostrarSecciones() {
  reveals.forEach((section) => {
    const windowHeight = window.innerHeight;
    const position = section.getBoundingClientRect().top;
    if (position < windowHeight - 100) {
      section.classList.add("active");
    }
  });
}

window.addEventListener("scroll", mostrarSecciones);
mostrarSecciones(); // ejecutar al cargar


/**
 * ==========================================
 *  CONTADORES ANIMADOS
 * ==========================================
 */
const numeros = document.querySelectorAll(".numero");
let contadoresIniciados = false;

function animarContadores() {
  numeros.forEach((numero) => {
    const objetivo = parseInt(numero.dataset.numero);
    let contador = 0;
    const incremento = objetivo / 100;

    const actualizar = () => {
      contador += incremento;
      if (contador < objetivo) {
        numero.innerText = Math.floor(contador);
        requestAnimationFrame(actualizar);
      } else {
        numero.innerText = objetivo;
      }
    };

    actualizar();
  });
}

window.addEventListener("scroll", () => {
  const seccion = document.querySelector(".estadisticas");
  if (!seccion) return;

  const posicion = seccion.getBoundingClientRect().top;
  if (posicion < window.innerHeight - 100 && !contadoresIniciados) {
    animarContadores();
    contadoresIniciados = true;
  }
});


/**
 * ==========================================
 *  HERO SLIDER (CAMBIO DE FONDO)
 * ==========================================
 */
const imagenesSlider = [
  "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=1600",
  "img/estructura.jpg",
  "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=1600",
  "https://images.unsplash.com/photo-1460317442991-0ec209397118?w=1600"
];

const slider = document.querySelector(".hero-slider");
if (slider) {
  let indice = 0;
  setInterval(() => {
    indice = (indice + 1) % imagenesSlider.length;
    slider.style.backgroundImage = `url('${imagenesSlider[indice]}')`;
  }, 4000);
}


/**
 * ==========================================
 *  MENÚ MÓVIL (TOGGLE)
 * ==========================================
 */
const menuToggle = document.querySelector(".menu-toggle");
const menu = document.querySelector(".menu");

menuToggle.addEventListener("click", () => {
  menu.classList.toggle("active");
});

/**
 * ==========================================
 *  MODAL PARA IMÁGENES DE PROYECTOS
 * ==========================================
 */
const modal = document.getElementById("modal");
const imagenGrande = document.getElementById("imagen-grande");
const imagenesProyecto = document.querySelectorAll(".proyecto img");
const cerrarModal = document.querySelector(".cerrar");

// Abrir modal al hacer clic en una imagen de proyecto
imagenesProyecto.forEach((img) => {
  img.addEventListener("click", (e) => {
    e.stopPropagation(); // evitar que el clic se propague al modal
    modal.style.display = "flex";
    imagenGrande.src = img.src;
  });
});

// Cerrar modal con el botón X
cerrarModal.addEventListener("click", () => {
  modal.style.display = "none";
});

// Cerrar modal al hacer clic fuera de la imagen (sobre el fondo oscuro)
modal.addEventListener("click", (e) => {
  // Si el clic fue directamente en el contenedor (no en la imagen)
  if (e.target === modal) {
    modal.style.display = "none";
  }
})