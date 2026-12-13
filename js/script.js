// ==========================================
// 1. ELEMENTOS DEL HTML
// ==========================================

const temporizador = document.getElementById("timer");
const precision = document.getElementById("accuracy");
const velocidad = document.getElementById("wpm");
const texto = document.getElementById("text-to-type");
const cargando = document.getElementById("loading-message");

const tiempoResta = 90;

// ==========================================
// 2. VARIABLES DE LA PRUEBA
// ==========================================

let inicioPrueba;
let tiempoRestante = tiempoResta;
let intervalo;

let pruebaIniciada = false;
let textoCargado = false;

let caracteres = [];
let posicion = 0;

let caracteresCorrectos = 0;
let errores = 0;

// ==========================================
// 3. CARGA Y VISUALIZACIÓN DEL TEXTO
// ==========================================

function cargarTexto() {
  // Elegir una cantidad aleatoria entre 4 y 8
  const cantidad = Math.floor(Math.random() * 5) + 4;

  textoCargado = false;
  caracteres = [];
  posicion = 0;

  texto.style.display = "none";
  texto.innerHTML = "";
  cargando.style.display = "flex";

  document.getElementById("timer-seconds").textContent = tiempoResta;
  document.getElementById("timer").textContent = tiempoResta;

  fetch(
    `https://api.tatoeba.org/v1/sentences?lang=spa&sort=random&limit=${cantidad}`,
  )
    .then((respuesta) => {
      if (!respuesta.ok) {
        throw new Error("No se pudo consultar la API");
      }

      return respuesta.json();
    })
    .then((datos) => {
      const oraciones = datos.data.map((oracion) => oracion.text);
      const textoCompleto = oraciones.join(" ");

      prepararTexto(textoCompleto);
    })
    .catch((error) => {
      console.error("Error al consultar la API:", error);

      prepararTexto(obtenerTextoRespaldo(cantidad));
    });
}

function prepararTexto(textoCompleto) {
  mostrarTexto(textoCompleto);

  texto.style.display = "block";
  cargando.style.display = "none";

  textoCargado = true;
}

function mostrarTexto(textoCompleto) {
  texto.innerHTML = "";

  caracteres = textoCompleto.split("");

  caracteres.forEach((caracter) => {
    const span = document.createElement("span");
    span.textContent = caracter;

    texto.appendChild(span);
  });

  actualizarCaracterActual();
}

// Obtener oraciones del archivo de respaldo
function obtenerTextoRespaldo(cantidad) {
  const disponibles = [...ORACIONES_RESPALDO];
  const seleccionadas = [];

  for (let i = 0; i < cantidad; i++) {
    const indice = Math.floor(Math.random() * disponibles.length);

    seleccionadas.push(disponibles.splice(indice, 1)[0]);
  }

  return seleccionadas.join(" ");
}

// ==========================================
// 4. CONTROL DE LA PRUEBA
// ==========================================

function iniciarTemporizador() {
  pruebaIniciada = true;
  inicioPrueba = performance.now();

  intervalo = setInterval(function () {
    tiempoRestante--;

    temporizador.textContent = tiempoRestante;

    if (tiempoRestante <= 0) {
      tiempoRestante = 0;
      temporizador.textContent = tiempoRestante;

      finalizarPrueba();
    }
  }, 1000);
}

function finalizarPrueba() {
  clearInterval(intervalo);

  pruebaIniciada = false;
  textoCargado = false;

  console.log("Prueba finalizada");
}

function reestablecerValores() {
  clearInterval(intervalo);

  inicioPrueba = null;

  tiempoRestante = tiempoResta;
  posicion = 0;
  pruebaIniciada = false;

  temporizador.textContent = tiempoResta;
  precision.textContent = 100;
  velocidad.textContent = 0;

  caracteresCorrectos = 0;
  errores = 0;

  mostrarTexto(caracteres.join(""));
}

function reiniciarPrueba() {
  if (caracteres.length === 0) return;

  reestablecerValores();
  textoCargado = true;
}

function nuevaPrueba() {
  reestablecerValores();
  cargarTexto();
}

// ==========================================
// 5. DETECCIÓN DEL TECLADO
// ==========================================

document.addEventListener("keydown", function (event) {
  
  // Comprobar si el texto está cargado
  if (!textoCargado) return;

  // No permitir borrar
  if (event.key === "Backspace") {
    console.log("Borrar");
    return;
  }

  // Ignorar teclas que no sean caracteres
  if (event.key.length !== 1) return;

  // Evitar acciones predeterminadas del navegador
  event.preventDefault();

  // Iniciar el temporizador con la primera pulsación válida
  if (!pruebaIniciada) {
    iniciarTemporizador();
  }

  // Comprobar el carácter escrito
  if (event.key === caracteres[posicion]) {
    pintar(posicion, "correct");
    caracteresCorrectos++;
  } else {
    pintar(posicion, "incorrect");
    errores++;
  }

  posicion++;
  actualizarCaracterActual();

  const tiempoTranscurrido = (performance.now() - inicioPrueba) / 1000;
  const minutos = tiempoTranscurrido / 60;

  if (minutos > 0) {
    velocidad.textContent = Math.round(caracteresCorrectos / 5 / minutos);
  }

  precision.textContent = Math.round(
    (caracteresCorrectos / (caracteresCorrectos + errores)) * 100,
  );

  // Comprobar si se ha terminado el texto
  if (posicion >= caracteres.length) {
    finalizarPrueba();
  }
});

// ==========================================
// 6. FUNCIONES VISUALES
// ==========================================

function pintar(posicion, clase) {
  const span = texto.children[posicion];

  if (span) {
    span.classList.add(clase);
  }
}

function actualizarCaracterActual() {
  texto.querySelectorAll(".current").forEach((span) => {
    span.classList.remove("current");
  });

  const siguienteCaracter = texto.children[posicion];

  if (siguienteCaracter) {
    siguienteCaracter.classList.add("current");
  }
}

// ==========================================
// 7. BOTONES
// ==========================================

document
  .getElementById("restart-button")
  .addEventListener("click", reiniciarPrueba);

document.getElementById("new-button").addEventListener("click", nuevaPrueba);

// ==========================================
// 8. INICIALIZACIÓN
// ==========================================

window.onload = function () {
  cargarTexto();
};
