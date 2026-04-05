// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var  lyricsData = [
  { text: "Dos años en una aventura", time: 1 },
  { text: "Y el pasaje, que vuelve a cambiar", time: 4 },
  { text: "Yo le tenía miedo a tanta altura", time: 7 },
  { text: "Y tú, una experta de tanto saltar", time: 10 },
  { text: "Me viste perseguir un sueño", time: 12 },
  { text: "Pero sosteniéndome en el piso igual", time: 16 },
  { text: "Se cumplió lo que tú decías", time: 19 },
  { text: "Poco a poco ya me siento menos mal", time: 22 },
  { text: "Un viaje no asegura casa", time: 25 },
  { text: "Una casa no evita viajar", time: 28 },
  { text: "Dicen que hay gente que es el camino", time: 31 },
  { text: "Y otras que te espera en el hogar", time: 34 },
  { text: "Me cago en esos comentarios", time: 37 },
  { text: "Solo son vivencias que han tenido un par", time: 40 },
  { text: "Porque para mí eres todo", time: 43 },
  { text: "Tú, mi carretera que parece hogar", time: 46 },

  { text: "A-a-a-ar", time: 49 },
  { text: "Ah-ah-ah-ah", time: 51 },
  { text: "Ya te conseguí, ahora no tengo apuro", time: 54 },
  { text: "Ah-ah-ah-ah", time: 58 },
  { text: "Ah-ah-ah-ah", time: 60 },
  { text: "Te estás volviendo mi lugar seguro", time: 63 },
  { text: "Te estás volviendo mi lugar seguro", time: 67 },

  { text: "Seis meses y parecen más", time: 72 },
  { text: "Vas pa tu casa y ya te echo de menos", time: 75 },
  { text: "Los girasoles no tenían sentido", time: 78 },
  { text: "Pero ya lo tienen desde que nos vemos", time: 81 },
  { text: "Y a nadie le queda un mapa del lunar", time: 85 },
  { text: "Que sabes que me pone mal", time: 88 },
  { text: "Dijiste que arreglé tu daño", time: 91 },
  { text: "Y tú, sin darte cuenta, me curaste igual", time: 94 },

  { text: "Soy fanático de tus locuras", time: 98 },
  { text: "Y cómo te ves en ropita interior", time: 101 },
  { text: "Y aunque mides poco, nadie está a tu altura", time: 104 },
  { text: "No eres la primera, pero sí mi único amor", time: 108 },
  { text: "Y cuando te siento lejos", time: 112 },
  { text: "Es como un zapato sin su otro par", time: 115 },
  { text: "Porque para mí eres todo", time: 118 },
  { text: "Tú, mi carretera que parece hogar", time: 121 },

  { text: "A-a-a-ar", time: 124 },
  { text: "Ah-ah-ah-ah", time: 126 },
  { text: "Ya te conseguí, ahora no tengo apuro", time: 129 },
  { text: "Ah-ah-ah-ah", time: 133 },
  { text: "Ah-ah-ah-ah", time: 135 },
  { text: "Te estás volviendo mi lugar seguro", time: 138 },
  { text: "Mi lugar seguro, oh yeah yeah", time: 142 },

  { text: "Porque para mí eres todo", time: 147 },
  { text: "Tú, mi carretera que parece hogar", time: 150 }
];

// Animar las letras
const offset = -0.15; // AJUSTE FINO (prueba entre -0.2 y 0.2)

let lastIndex = -1;

function updateLyrics() {
  const time = audio.currentTime + offset;
  let currentIndex = -1;

  // encontrar línea actual (más preciso)
  for (let i = 0; i < lyricsData.length; i++) {
    if (time >= lyricsData[i].time) {
      currentIndex = i;
    } else {
      break;
    }
  }

  if (currentIndex !== -1) {
    const currentLine = lyricsData[currentIndex];
    const nextLine = lyricsData[currentIndex + 1];

    // SOLO actualiza si cambia la línea (evita parpadeo)
    if (currentIndex !== lastIndex) {
      lyrics.innerText = currentLine.text;
      lastIndex = currentIndex;
    }

    // animación suave
    let opacity = 1;

    if (nextLine) {
      const duration = nextLine.time - currentLine.time;
      const progress = (time - currentLine.time) / duration;

      // fade in + fade out suave tipo Spotify
      if (progress < 0.15) {
        opacity = progress / 0.15;
      } else if (progress > 0.85) {
        opacity = (1 - progress) / 0.15;
      }
    }

    lyrics.style.opacity = Math.max(0, Math.min(1, opacity));

  } else {
    lyrics.style.opacity = 0;
    lyrics.innerText = "";
  }
}

// IMPORTANTE
audio.addEventListener("timeupdate", updateLyrics);


//funcion titulo
// Función para ocultar el título después de 216 segundos
function ocultarTitulo() {
  var titulo = document.querySelector(".titulo");
  titulo.style.animation =
    "fadeOut 3s ease-in-out forwards"; /* Duración y función de temporización de la desaparición */
  setTimeout(function () {
    titulo.style.display = "none";
  }, 3000); // Espera 3 segundos antes de ocultar completamente
}

// Llama a la función después de 216 segundos (216,000 milisegundos)
setTimeout(ocultarTitulo, 216000);