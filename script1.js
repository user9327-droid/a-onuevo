// CONFIGURACIÓN: Cambia a la fecha que desees
const fechaObjetivo = new Date("Jan 1, 2026 00:00:00").getTime();

const frases = [
    "Limpiando el polvo mágico del cofre...",
    "Acomodando los deseos para el 2026...",
    "Cocinando las uvas de la suerte...",
    "Preparando los fuegos artificiales...",
    "Escribiendo tu carta secreta...",
    "Asegurando el brillo de las estrellas...",
    "Cargando la música de celebración...",
    "Casi listo para el gran momento..."
];

document.getElementById("frase-mantenimiento").innerText = frases[Math.floor(Math.random() * frases.length)];

const x = setInterval(function() {
    const ahora = new Date().getTime();
    const distancia = fechaObjetivo - ahora;

    const d = Math.floor(distancia / (1000 * 60 * 60 * 24));
    const h = Math.floor((distancia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((distancia % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((distancia % (1000 * 60)) / 1000);

    // Actualizar elementos
    document.getElementById("big-days").innerText = d < 10 ? "0"+d : d;
    document.getElementById("big-hours").innerText = h < 10 ? "0"+h : h;
    document.getElementById("dias").innerText = d;
    document.getElementById("horas").innerText = h;
    document.getElementById("minutos").innerText = m;
    document.getElementById("segundos").innerText = s;

    if (distancia < 0) {
        clearInterval(x);
        document.getElementById("frase-mantenimiento").innerText = "¡FELIZ AÑO NUEVO! El cofre está abierto.";
    }
}, 1000);


function intentarEntrar() {
    const ahora = new Date().getTime();
    const fechaObjetivo = new Date("Jan 1, 2026 00:00:00").getTime();

    if (ahora < fechaObjetivo) {
        const err = document.getElementById("error");
        err.innerText = "⚠️ Estamos trabajando en ello... ¡Vuelve en Año Nuevo!";
        err.style.display = "block";
    } else {
        // Aquí es donde se vincula con la segunda página
        window.location.href = "carta.html"; 
    }
}
// ... (Todo el código del contador anterior va aquí) ...

// === CÓDIGO ESPECÍFICO PARA LA CARTA ===
if (document.querySelector('.carta-container')) { // Solo ejecuta si estamos en carta.html
    const textoMensaje = `¡Feliz Año Nuevo! 🎉\n\n Querido/a [Nombre Especial],\n\nLo logramos! El contador llegó a cero y el nuevo año ha comenzado con un estallido de alegría. Te deseo un 2026 lleno de momentos inolvidables, éxitos y mucha felicidad. Que cada día sea una nueva oportunidad para crecer, soñar y alcanzar todo lo que te propongas.\n\nQue este año te traiga paz, amor y prosperidad. Gracias por ser parte de mi vida y por compartir este emocionante momento conmigo.\n\nCon todo mi cariño y los mejores deseos,`;
    let indiceTexto = 0;
    const elementoTextoCarta = document.getElementById("texto-carta");
    const musicaCarta = document.getElementById("musica-carta");

    function escribirCarta() {
        if (indiceTexto < textoMensaje.length) {
            if (textoMensaje.charAt(indiceTexto) === '\n') {
                elementoTextoCarta.innerHTML += '<br>'; // Salto de línea para párrafos
            } else {
                elementoTextoCarta.innerHTML += textoMensaje.charAt(indiceTexto);
            }
            indiceTexto++;
            setTimeout(escribirCarta, 40); // Velocidad de escritura
        } else {
            // Cuando termina de escribir, podemos asegurar que la música y fuegos comienzan
            if (musicaCarta) {
                musicaCarta.play().catch(e => console.log("Error al reproducir música:", e));
            }
            generarFuegosArtificiales();
        }
    }

    // Función para generar fuegos artificiales
    const coloresFuegos = ['color1', 'color2', 'color3', 'color4', 'color5'];
    function generarFuegosArtificiales() {
        const fireworksContainer = document.getElementById('fireworks-container');
        setInterval(() => {
            if (!fireworksContainer) return;

            const firework = document.createElement('div');
            firework.className = 'firework ' + coloresFuegos[Math.floor(Math.random() * coloresFuegos.length)];
            
            const startX = Math.random() * window.innerWidth;
            const startY = window.innerHeight; // Empiezan desde abajo
            
            firework.style.setProperty('--x', `${startX}px`);
            firework.style.setProperty('--y', `${startY}px`);
            
            fireworksContainer.appendChild(firework);

            setTimeout(() => {
                firework.remove();
            }, 3000); // Remueve el fuego después de su animación
        }, 500); // Cada medio segundo lanza un nuevo fuego
    }

    // Iniciar la escritura de la carta al cargar la página
    window.onload = escribirCarta;
}
// Fin del código específico para la carta








function intentarEntrar() {
    const musica = document.getElementById("musica");
    
    if (musica) {
        // Forzamos volumen y tiempo
        musica.volume = 0.7;
        musica.currentTime = 0; 
        
        // El truco definitivo: reproducir ANTES de cambiar de página
        musica.play()
            .then(() => {
                console.log("¡Sonando!");
                // Esperamos medio segundo para que el usuario oiga el inicio
                setTimeout(() => {
                    window.location.href = "carta.html";
                }, 600);
            })
            .catch(err => {
                console.log("Error de audio, pero entramos igual:", err);
                window.location.href = "carta.html";
            });
    } else {
        window.location.href = "carta.html";
    }
}