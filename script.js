/**
 * PROYECTO: SÚPER PAPÁ - EDICIÓN COLECCIONISTA
 * Programado por: Ariadni & Ariadna
 */

let hits = 0;
const totalHitsRequired = 5;
let gameTimer;
let speed = 2000; // El escudo se mueve solo cada 2 segundos si no le das

// Referencias a elementos del DOM
const target = document.getElementById('target');
const gameScreen = document.getElementById('game-screen');
const riddleScreen = document.getElementById('riddle-screen');
const storyScreen = document.getElementById('story-screen');
const bgMusic = document.getElementById('bgMusic');
const applauseSound = document.getElementById('applauseSound');

// Lista de onomatopeyas para el efecto visual
const comicWords = ['¡PUM!', '¡ZAS!', '¡ZAP!', '¡POW!', '¡WOW!', '¡SUPER!', '¡BRUTAL!'];

/**
 * FASE 0: INICIO
 */
function startGame() {
    document.getElementById('intro-screen').classList.add('hidden');
    gameScreen.classList.remove('hidden');
    
    // Intentar reproducir música (algunos navegadores lo bloquean hasta el primer click)
    bgMusic.play().catch(() => console.log("Esperando interacción para audio..."));
    
    moveTarget(); // Iniciar el movimiento del logo
}

/**
 * FASE 1: LÓGICA DEL JUEGO
 */
function handleHit() {
    hits++;
    clearTimeout(gameTimer); // Resetear el tiempo de "huida" del logo

    // 1. Crear efecto visual de Onomatopeya
    createComicPopEffect();

    // 2. Feedback visual en el logo (brillo y vibración)
    target.classList.add('glitch-hit');
    setTimeout(() => target.classList.remove('glitch-hit'), 200);

    // 3. Actualizar HUD
    document.getElementById('percent').innerText = Math.round((hits / totalHitsRequired) * 100);

    if (hits >= totalHitsRequired) {
        // Victoria en el juego -> Ir a Adivinanza
        gameScreen.classList.add('hidden');
        riddleScreen.classList.remove('hidden');
    } else {
        // DIFICULTAD PRO: El logo se mueve más rápido cada vez
        speed -= 300; 
        moveTarget();
    }
}

/**
 * Función para posicionar el logo de Superman aleatoriamente
 */
function moveTarget() {
    const margin = 120;
    const x = Math.random() * (window.innerWidth - margin * 2) + margin;
    const y = Math.random() * (window.innerHeight - margin * 2) + margin;
    
    target.style.left = `${x}px`;
    target.style.top = `${y}px`;
    
    // Rotación aleatoria para que sea más difícil de clicar
    const randomRotation = Math.random() * 60 - 30;
    target.style.transform = `translate(-50%, -50%) rotate(${randomRotation}deg)`;

    // Si tu padre no le da a tiempo, el logo se escapa (recursividad)
    gameTimer = setTimeout(moveTarget, speed);
}

/**
 * EFECTO DINÁMICO: Crea un "¡PUM!" en la posición del click
 */
function createComicPopEffect() {
    const comicPop = document.createElement('div');
    comicPop.classList.add('comic-text');
    
    // Palabra aleatoria
    comicPop.innerText = comicWords[Math.floor(Math.random() * comicWords.length)];
    
    // Posición basada en el logo de Superman
    const rect = target.getBoundingClientRect();
    comicPop.style.left = `${rect.left + (Math.random() * 40 - 20)}px`;
    comicPop.style.top = `${rect.top - 40}px`;
    
    gameScreen.appendChild(comicPop);
    
    // Gestión de memoria: borrar el elemento tras la animación
    setTimeout(() => comicPop.remove(), 700);
}

/**
 * FASE 2: VALIDACIÓN DE LA ADIVINANZA
 */
function checkRiddle() {
    const val = document.getElementById('riddle-input').value.toLowerCase().trim();
    
    // Aceptamos varias opciones por si acaso
    if (val.includes("papa") || val.includes("papá") || val.includes("padre") || val.includes("superman")) {
        
        // Efectos de éxito
        applauseSound.play();
        confetti({ 
            particleCount: 200, 
            spread: 100, 
            origin: { y: 0.6 },
            colors: ['#D52B1E', '#FFD700', '#00f3ff'] 
        });

        // Pasar al Cuento Final
        riddleScreen.classList.add('hidden');
        storyScreen.classList.remove('hidden');
        document.body.style.overflowY = "auto"; // Habilitar scroll

        // Animación de entrada suave para las fotos gigantes
        animatePhotos();
        
    } else {
        document.getElementById('error-msg').classList.remove('hidden');
    }
}

/**
 * FASE 3: ANIMACIÓN DEL CUENTO
 */
function animatePhotos() {
    const frames = document.querySelectorAll('.photo-frame');
    frames.forEach((frame, index) => {
        frame.style.opacity = "0";
        frame.style.transform = "translateY(50px) rotate(-5deg)";
        
        setTimeout(() => {
            frame.style.transition = "all 1s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
            frame.style.opacity = "1";
            frame.style.transform = "translateY(0) rotate(-2deg)";
        }, 600 * (index + 1));
    });
}