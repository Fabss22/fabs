const mensajes = [
  "Hola mi amor 💕",
  "Sé que te hice pasar un mal momento, lo siento mucho 🥺",
  "Eres lo más hermoso que me ha pasado 💖",
  "No quiero perderte jamás 🌹",
  "Prometo mejorar cada día ✨",
  "Te amo con todo mi corazón ❤️",
  "A veces tu distancia me hace pensar cosas que no son ciertas, pero quiero que sepas que eres lo más importante para mí 💕",
  "Confío en ti, confía en mí y en nuestra relación 💍",
  "Quiero pasar el resto de mi vida contigo 💞"
];

const contenedor = document.getElementById("mensajes");

let i = 0;
function mostrarMensajes() {
  if (i < mensajes.length) {
    const p = document.createElement("p");
    p.className = "mensaje";
    p.innerText = mensajes[i];
    contenedor.appendChild(p);
    setTimeout(() => p.classList.add("mostrar"), 100);
    i++;
    setTimeout(mostrarMensajes, 3000);
  }
}
mostrarMensajes();

function mostrarOpciones() {
  const botones = document.getElementById("botones");
  botones.innerHTML = `
    <button onclick="perdonar()">Sí 💕</button>
    <button id="btnNo" onmouseover="escapar()">No 💔</button>
  `;
}

function perdonar() {
  alert("¡Gracias mi amor! 💕 Me haces la persona más feliz del mundo 😘");
}

function escapar() {
  const btnNo = document.getElementById("btnNo");
  const x = Math.floor(Math.random() * 60) + 20; // posición random
  const y = Math.floor(Math.random() * 60) + 20;
  btnNo.style.position = "absolute";
  btnNo.style.left = x + "vw";
  btnNo.style.top = y + "vh";
}

// corazones flotando
function crearCorazon() {
  const corazon = document.createElement("div");
  corazon.className = "floating";
  corazon.innerText = "❤️";
  corazon.style.left = Math.random() * 100 + "vw";
  document.body.appendChild(corazon);
  setTimeout(() => corazon.remove(), 6000);
}
setInterval(crearCorazon, 800);
