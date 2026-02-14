document.addEventListener('DOMContentLoaded', () => {


        // --- 1. Animación de entrada al hacer Scroll ---
    const observerOptions = { threshold: 0.2 };
    
    const timelineObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            }
        });
    }, observerOptions);

    document.querySelectorAll(".timeline-event").forEach(event => {
        timelineObserver.observe(event);
    });

    // --- MOTOR 1: JUEGO DE NOMBRE (VERSIÓN MEJORADA) ---

const targetName = "GISHE"; // <-- Puedes cambiar el nombre aquí
const nameGameContainer = document.getElementById('name-game-container');
const mainContent = document.getElementById('main-content');
const slotsContainer = document.getElementById('letter-slots');
const tilesContainer = document.getElementById('letter-tiles');
let currentGuess = "";

function setupNameGame() {
    const scrambledName = targetName.toUpperCase().split('').sort(() => 0.5 - Math.random());
    
    // Crea los espacios vacíos para las letras
    for (let i = 0; i < targetName.length; i++) {
        const slot = document.createElement('div');
        slot.className = 'slot'; 
        slot.id = `slot-${i}`;
        slotsContainer.appendChild(slot);
    }
    
    // Crea las fichas con las letras desordenadas
    scrambledName.forEach(letter => {
        const tile = document.createElement('div');
        tile.className = 'tile'; 
        tile.textContent = letter;
        // 👇 Se quita el "{ once: true }" porque ya no es necesario
        tile.addEventListener('click', () => handleTileClick(letter, tile));
        tilesContainer.appendChild(tile);
    });
}

function handleTileClick(letter, tile) {
    const slot = document.getElementById(`slot-${currentGuess.length}`);
    if (slot) {
        slot.textContent = letter;
        currentGuess += letter;
        
        // 👇 ¡AQUÍ ESTÁ LA MAGIA!
        // En lugar de cambiar el color, ahora la ficha desaparece.
        tile.style.display = 'none';
    }
    
    // Comprueba si ya se ha completado el nombre
    if (currentGuess.length === targetName.length) {
        checkName();
    }
}

function checkName() {
    if (currentGuess.toUpperCase() === targetName.toUpperCase()) {
        // Si el nombre es correcto, oculta el juego y muestra el contenido principal
        nameGameContainer.style.transition = 'opacity 0.5s';
        nameGameContainer.style.opacity = '0';
        setTimeout(() => {
            nameGameContainer.style.display = 'none';
            mainContent.style.display = 'block';
            setInterval(updateFriendshipTime, 1000); // Inicia el contador de amistad
            updateFriendshipTime();
        }, 500);
    } else {
        // Si el nombre es incorrecto, resetea el juego
        alert("¡Nombre incorrecto! Inténtalo de nuevo.");
        currentGuess = "";
        slotsContainer.innerHTML = '';
        tilesContainer.innerHTML = '';
        setupNameGame(); // Vuelve a empezar el juego
    }
}

// Inicia el juego cuando la página carga
setupNameGame();


    // --- MOTOR 2: CONTADOR DE AMISTAD ---
    const friendshipStartDate = new Date("2025-03-03T09:00:00"); // <-- CAMBIA ESTA FECHA
    const timeDisplay = document.getElementById('time-display');
    
    function updateFriendshipTime() {
        const now = new Date();
        const diff = now - friendshipStartDate;
        
        const totalSeconds = Math.floor(diff / 1000);
        const totalMinutes = Math.floor(totalSeconds / 60);
        const totalHours = Math.floor(totalMinutes / 60);
        
        let tempDate = new Date(friendshipStartDate);
        let years = 0;
        
        while (tempDate.getTime() + (365.25 * 24 * 60 * 60 * 1000) <= now.getTime()) {
            years++;
            tempDate.setFullYear(tempDate.getFullYear() + 1);
        }
        
        const remainingDays = Math.floor((now - tempDate) / (24 * 60 * 60 * 1000));
        const hours = totalHours % 24;
        const minutes = totalMinutes % 60;
        const seconds = totalSeconds % 60;
        
        timeDisplay.innerHTML = `
            <span>${years}</span> años, 
            <span>${remainingDays}</span> días, 
            <span>${hours}</span> horas, 
            <span>${minutes}</span> minutos y 
            <span>${seconds}</span> segundos 
            <br>de una amistad increíble.
        `;
    }

    // --- MOTOR 3: ANIMACIÓN DE SCROLL ---
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => { 
            if (entry.isIntersecting) entry.target.classList.add('in-view'); 
        });
    }, { threshold: 0.1 });
    document.querySelectorAll('.timeline-event').forEach(event => observer.observe(event));

    // --- MOTOR 4: TARJETAS QUE GIRAN ---
    document.querySelectorAll('.card').forEach(card => 
        card.addEventListener('click', () => card.classList.toggle('is-flipped'))
    );

    // --- MOTOR 5: ROMPECABEZAS INTERACTIVO ---
    const puzzlePieces = document.querySelectorAll('.puzzle-piece');
    const puzzleMessage = document.querySelector('#puzzle-message p');
    let revealedPieces = 0;
    
    puzzlePieces.forEach((piece, index) => {
        piece.addEventListener('click', () => {
            if (!piece.classList.contains('revealed')) {
                piece.classList.add('revealed');
                revealedPieces++;
                
                // Actualizar mensaje
                if (revealedPieces === 9) {
                    puzzleMessage.textContent = '¡Completaste el rompecabezas! Eres increíble en todos los sentidos 💖';
                    puzzleMessage.style.fontSize = '1.2em';
                    puzzleMessage.style.fontWeight = '700';
                } else {
                    puzzleMessage.textContent = `${revealedPieces}/9 piezas reveladas. ¡Sigue descubriendo!`;
                }
            }
        });
    });

    // --- MOTOR 6: ACERTIJOS (VERSIÓN CORREGIDA Y MEJORADA) ---
const modal = document.getElementById('riddle-modal');
const modalQuestion = document.getElementById('modal-question');
const modalInput = document.getElementById('modal-answer-input');
const modalSubmit = document.getElementById('modal-submit-button');
const closeButton = document.querySelector('.close-button');

let currentRewardId = '';
let currentCorrectAnswer = '';

// Función para abrir el modal con el acertijo correcto
document.querySelectorAll('.interactive-riddle').forEach(el => {
    el.addEventListener('click', () => {
        currentRewardId = el.dataset.rewardId;
        currentCorrectAnswer = el.dataset.riddleAnswer.toLowerCase(); // Guardamos la respuesta en minúsculas
        modalQuestion.textContent = el.dataset.riddleQuestion;
        modalInput.value = '';
        modal.style.display = 'block';
        modalInput.focus();
    });
});

// Función para procesar la respuesta
function processAnswer() {
    const userAnswer = modalInput.value.trim().toLowerCase();

    if (userAnswer === currentCorrectAnswer) {
        // Respuesta correcta
        const rewardElement = document.getElementById(currentRewardId);
        
        if (rewardElement) {
            // Hacemos visible el elemento de recompensa
            rewardElement.style.display = 'block';

            // Si es un video, lo reproducimos
            if (rewardElement.tagName === 'VIDEO') {
                rewardElement.play().catch(error => {
                    console.error("Error al intentar reproducir el video:", error);
                    alert("No se pudo reproducir el video automáticamente. Por favor, dale play manualmente.");
                });
            }
        }
        
        // Cerramos el modal
        modal.style.display = 'none';

    } else {
        // Respuesta incorrecta
        alert('Respuesta incorrecta. ¡Inténtalo de nuevo!');
        modalInput.value = '';
        modalInput.focus();
    }
}

// --- Eventos del Modal ---

// 1. Al hacer clic en el botón "Responder"
modalSubmit.addEventListener('click', processAnswer);

// 2. Al presionar "Enter" en el campo de texto
modalInput.addEventListener('keyup', function(event) {
    if (event.key === "Enter") {
        processAnswer();
    }
});

// 3. Al hacer clic en la 'X' para cerrar
closeButton.addEventListener('click', () => {
    modal.style.display = 'none';
});

// 4. Al hacer clic fuera del modal para cerrar
window.addEventListener('click', (event) => {
    if (event.target == modal) {
        modal.style.display = 'none';
    }
});
// --- FIN DEL MOTOR 6 ---




// --- FUNCIÓN handleAnswer ACTUALIZADA ---
function handleAnswer() {
    if (modalInput.value.trim().toLowerCase() === currentCorrectAnswer.toLowerCase()) {
        // 1. Usamos un nombre genérico: rewardElement
        const rewardElement = document.getElementById(currentRewardId);

        // Si el elemento de recompensa existe...
        if (rewardElement) {
            // 2. Hacemos visible el elemento (funciona para img y video)
            rewardElement.classList.add('visible');

            // 3. Si es un VÍDEO, le damos a play
            if (rewardElement.tagName === 'VIDEO') {
                rewardElement.play();
            }
        }
        
        modal.style.display = 'none';
    } else { 
        alert('¡Respuesta incorrecta!'); 
    }
}
// --- FIN DE LA FUNCIÓN ACTUALIZADA ---

modalSubmit.addEventListener('click', handleAnswer);
modalInput.addEventListener('keyup', e => { 
    if (e.key === "Enter") handleAnswer(); 
});
closeButton.onclick = () => { 
    modal.style.display = 'none'; 
};
window.onclick = e => { 
    if (e.target == modal) modal.style.display = 'none'; 
};


    // --- MOTOR 7: SOPA DE LETRAS ---
    // --- COMIENZA EL BLOQUE A REEMPLAZAR ---

const wsGame = {
    words: ["ALEGRE", "FUERTE", "LEAL", "UNICA", "HERMOSA", "INCREIBLE", "AUTENTICA", "RESILIENTE", "INTELIGENTE"], // <-- CAMBIA ESTAS PALABRAS
    gridSize: 12,
    grid: [],
    foundWords: [],

    init() {
        const gridContainer = document.getElementById('wordsearch-grid');
        gridContainer.innerHTML = '';
        // Las siguientes dos líneas son del nuevo CSS adaptable, si no lo has puesto, no harán nada malo.
        gridContainer.style.gridTemplateColumns = `repeat(${this.gridSize}, 1fr)`;
        gridContainer.style.gridTemplateRows = `repeat(${this.gridSize}, 1fr)`;

        const ul = document.createElement('ul');
        document.getElementById('word-list').innerHTML = '';
        this.words.forEach(word => {
            const li = document.createElement('li');
            li.id = `word-${word}`;
            li.textContent = word;
            ul.appendChild(li);
        });
        document.getElementById('word-list').appendChild(ul);

        this.grid = Array(this.gridSize).fill(null).map(() => Array(this.gridSize).fill(''));
        this.placeWords();
        this.fillRandom();
        this.render();
    },

    placeWords() {
        const directions = [{ r: 0, c: 1 }, { r: 1, c: 0 }, { r: 1, c: 1 }];
        this.words.forEach(word => {
            let placed = false, attempts = 0;
            while (!placed && attempts < 100) {
                const dir = directions[Math.floor(Math.random() * directions.length)];
                const rStart = Math.floor(Math.random() * this.gridSize);
                const cStart = Math.floor(Math.random() * this.gridSize);
                let r = rStart, c = cStart;
                let fits = true;

                for (let i = 0; i < word.length; i++) {
                    if (r < 0 || r >= this.gridSize || c < 0 || c >= this.gridSize ||
                        (this.grid[r][c] !== '' && this.grid[r][c] !== word[i])) {
                        fits = false;
                        break;
                    }
                    r += dir.r;
                    c += dir.c;
                }

                if (fits) {
                    r = rStart;
                    c = cStart;
                    for (let i = 0; i < word.length; i++) {
                        this.grid[r][c] = word[i];
                        r += dir.r;
                        c += dir.c;
                    }
                    placed = true;
                }
                attempts++;
            }
        });
    },

    fillRandom() {
        const alphabet = "ABCDEFGHIJKLMNÑOPQRSTUVWXYZ";
        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize; c++) {
                if (this.grid[r][c] === '') {
                    this.grid[r][c] = alphabet[Math.floor(Math.random() * alphabet.length)];
                }
            }
        }
    },

    render() {
        const gridContainer = document.getElementById('wordsearch-grid');
        for (let r = 0; r < this.gridSize; r++) {
            for (let c = 0; c < this.gridSize; c++) {
                const cell = document.createElement('div');
                cell.className = 'grid-cell';
                cell.dataset.r = r;
                cell.dataset.c = c;
                cell.textContent = this.grid[r][c];
                gridContainer.appendChild(cell);
            }
        }
        this.handleSelection();
    },

    handleSelection() {
        const gridContainer = document.getElementById('wordsearch-grid');
        let isSelecting = false;
        let startCell = null;
        let lastCell = null; // Para evitar recalcular sobre la misma celda en touchmove

        // --- Funciones auxiliares para unificar lógica ---
        const startSelection = (target) => {
            if (target && target.classList.contains('grid-cell')) {
                isSelecting = true;
                startCell = target;
                lastCell = target;
                document.querySelectorAll('.grid-cell.selecting').forEach(c => c.classList.remove('selecting'));
                startCell.classList.add('selecting');
            }
        };

        const moveSelection = (target) => {
            if (isSelecting && target && target.classList.contains('grid-cell') && target !== lastCell) {
                lastCell = target;
                document.querySelectorAll('.grid-cell.selecting').forEach(c => c.classList.remove('selecting'));
                this.highlightPath(startCell, target);
            }
        };

        const endSelection = () => {
            if (!isSelecting) return;
            isSelecting = false;

            const selectedCells = document.querySelectorAll('.grid-cell.selecting');
            if (selectedCells.length > 0) {
                let selectedWord = "", reversedWord = "";
                selectedCells.forEach(c => selectedWord += c.textContent);
                reversedWord = selectedWord.split('').reverse().join('');

                const checkAndMarkWord = (word) => {
                    if (this.words.includes(word) && !this.foundWords.includes(word)) {
                        this.foundWords.push(word);
                        selectedCells.forEach(c => c.classList.add('found'));
                        document.getElementById(`word-${word}`).classList.add('found');
                        return true;
                    }
                    return false;
                };

                if (!checkAndMarkWord(selectedWord)) {
                    checkAndMarkWord(reversedWord);
                }
            }

            if (this.foundWords.length === this.words.length) {
                setTimeout(() => {
                    iniciarLluviaDeCorazones();
                }, 1000);
            }

            document.querySelectorAll('.grid-cell.selecting').forEach(c => c.classList.remove('selecting'));
            startCell = null;
            lastCell = null;
        };

        // --- Asignación de Eventos ---
        gridContainer.addEventListener('mousedown', e => { e.preventDefault(); startSelection(e.target); });
        gridContainer.addEventListener('mousemove', e => { e.preventDefault(); moveSelection(e.target); });
        document.addEventListener('mouseup', endSelection);

        gridContainer.addEventListener('touchstart', e => {
            e.preventDefault();
            startSelection(e.touches[0].target);
        });
        gridContainer.addEventListener('touchmove', e => {
            e.preventDefault();
            const touch = e.touches[0];
            const element = document.elementFromPoint(touch.clientX, touch.clientY);
            moveSelection(element);
        });
        window.addEventListener('touchend', endSelection);
        window.addEventListener('touchcancel', endSelection);
    },

    highlightPath(start, end) {
        const r1 = parseInt(start.dataset.r), c1 = parseInt(start.dataset.c);
        const r2 = parseInt(end.dataset.r), c2 = parseInt(end.dataset.c);
        const dr = r2 - r1, dc = c2 - c1;

        if (dr === 0 || dc === 0 || Math.abs(dr) === Math.abs(dc)) {
            const steps = Math.max(Math.abs(dr), Math.abs(dc));
            const r_step = dr === 0 ? 0 : dr / steps, c_step = dc === 0 ? 0 : dc / steps;
            for (let i = 0; i <= steps; i++) {
                const cell = document.querySelector(`.grid-cell[data-r="${r1 + i * r_step}"][data-c="${c1 + i * c_step}"]`);
                if (cell) cell.classList.add('selecting');
            }
        }
    }
};

// --- FIN DEL BLOQUE A REEMPLAZAR ---

    wsGame.init();

    // --- MOTOR 8: RASPA Y GANA (VERSIÓN CORREGIDA CON BOTÓN CLICKEABLE) ---

function setupScratchCard(canvasId) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    
    // 👇 --- NUEVO: Variables para seguir el progreso del raspado ---
    const totalPixels = canvas.width * canvas.height;
    let scratchedPixelCount = 0;
    let isRevealed = false; // Para asegurar que el código solo se ejecute una vez

    function drawScratchLayer() {
        ctx.globalCompositeOperation = 'source-over';
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#B48811');
        gradient.addColorStop(0.2, '#F0E68C');
        gradient.addColorStop(0.5, '#FFD700');
        gradient.addColorStop(0.8, '#F0E68C');
        gradient.addColorStop(1, '#B48811');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
        ctx.font = "bold 30px 'Caveat', cursive";
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('¡Ráspame!', canvas.width / 2, canvas.height / 2);
    }

    let isDrawing = false;
    
    function getEventLocation(e) {
        if (e.touches && e.touches.length > 0) {
            const touch = e.touches[0];
            const rect = canvas.getBoundingClientRect();
            return { x: touch.clientX - rect.left, y: touch.clientY - rect.top };
        }
        return { x: e.offsetX, y: e.offsetY };
    }

    function scratch(e) {
        if (!isDrawing) return;
        e.preventDefault();

        const loc = getEventLocation(e);
        ctx.globalCompositeOperation = 'destination-out';
        ctx.beginPath();
        ctx.arc(loc.x, loc.y, 20, 0, Math.PI * 2, false);
        ctx.fill();

        // 👇 --- NUEVO: Lógica para comprobar si se ha raspado suficiente ---
        if (!isRevealed) {
            // Obtenemos los datos de los píxeles del canvas
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let transparentPixels = 0;
            // Contamos cuántos píxeles son transparentes
            for (let i = 3; i < pixels.length; i += 4) {
                if (pixels[i] === 0) {
                    transparentPixels++;
                }
            }
            // Calculamos el porcentaje
            const scratchedPercentage = transparentPixels / totalPixels;

            // Si se ha raspado más del 70%, hacemos desaparecer el canvas
            if (scratchedPercentage > 0.7) {
                isRevealed = true;
                // Hacemos que el canvas desaparezca con una suave transición
                canvas.style.transition = 'opacity 0.5s';
                canvas.style.opacity = '0';
                setTimeout(() => {
                    canvas.style.display = 'none';
                }, 500); // El tiempo debe coincidir con la transición
            }
        }
    }

    canvas.addEventListener('mousedown', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('touchstart', (e) => { isDrawing = true; scratch(e); });
    canvas.addEventListener('mousemove', scratch);
    canvas.addEventListener('touchmove', scratch);
    canvas.addEventListener('mouseup', () => isDrawing = false);
    canvas.addEventListener('touchend', () => isDrawing = false);
    canvas.addEventListener('mouseleave', () => isDrawing = false);

    drawScratchLayer();
}


    // Inicializa ambas tarjetas de raspa y gana
    setupScratchCard('scratch-canvas-1');
    setupScratchCard('scratch-canvas-2');


    // *--- FUNCIÓN PARA LA LLUVIA DE CORAZONES ---*
function iniciarLluviaDeCorazones() {
    const container = document.getElementById('heart-rain-container');
    if (!container) return;

    const heartsToCreate = 30; // Número de corazones que caerán

    for (let i = 0; i < heartsToCreate; i++) {
        const heart = document.createElement('div');
        heart.classList.add('heart-particle');
        heart.innerHTML = '❤️';

        // Aleatoriedad para un efecto natural
        const startX = Math.random() * 100; // Posición horizontal inicial (0 a 100%)
        const duration = Math.random() * 3 + 4; // Duración de la caída (4 a 7 segundos)
        const delay = Math.random() * 5; // Retraso antes de empezar a caer (0 a 5 segundos)

        heart.style.left = `${startX}vw`;
        heart.style.animationDuration = `${duration}s`;
        heart.style.animationDelay = `${delay}s`;

        container.appendChild(heart);

        // Limpieza: elimina el corazón del DOM después de que termine su animación
        setTimeout(() => {
            heart.remove();
        }, (duration + delay) * 1000);
    }
}


/* --- MOTOR 9: BOTÓN DE ACEPTACIÓN (VERSIÓN CON NOTITA PERSONALIZADA) --- */

// ... (tus otras constantes como 'modal', 'modalQuestion', etc.)

// Constantes para la nueva notita
const customAlert = document.getElementById('custom-alert-modal');
const closeAlertBtn = document.getElementById('close-alert-btn');


// 1. Seleccionamos el botón de la tarjeta de invitación
const acceptButton = document.getElementById('accept-invitation-btn');

// 2. Le decimos al botón qué hacer cuando se le haga clic
acceptButton.addEventListener('click', () => {
    
    // Inicia la explosión de corazones como antes
    iniciarLluviaDeCorazones();
    
    // MUESTRA LA NUEVA NOTITA en lugar del alert()
    customAlert.style.display = 'flex';
    
    // Desactiva el botón como antes
    acceptButton.disabled = true;
    acceptButton.textContent = "¡Aceptada!";
});

// 3. Añadimos la lógica para CERRAR la notita
closeAlertBtn.addEventListener('click', () => {
    customAlert.style.display = 'none';
});

// (Opcional) Cierra la notita si se hace clic en el fondo oscuro
window.addEventListener('click', (event) => {
    if (event.target == customAlert) {
        customAlert.style.display = 'none';
    }
});


    }); // Fin de DOMContentLoaded