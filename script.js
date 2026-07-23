/**
 * Neon Cyberpunk Tic Tac Toe Engine
 * Built with HTML5, CSS3, Vanilla JavaScript & Web Audio API
 */

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const boardElement = document.getElementById('board');
    const cellElements = document.querySelectorAll('[data-cell-index]');
    const statusBar = document.getElementById('status-bar');
    const turnIndicatorText = document.getElementById('turn-indicator-text');
    const winningLine = document.getElementById('winning-line');
    
    // Score elements
    const scoreXElement = document.getElementById('score-x');
    const scoreOElement = document.getElementById('score-o');
    const scoreTiesElement = document.getElementById('score-ties');
    const cardX = document.getElementById('card-x');
    const cardO = document.getElementById('card-o');
    const playerXName = document.getElementById('player-x-name');
    const playerOName = document.getElementById('player-o-name');

    // Controls & Settings
    const modePvpBtn = document.getElementById('mode-pvp');
    const modeAiBtn = document.getElementById('mode-ai');
    const aiDifficultyContainer = document.getElementById('ai-difficulty-container');
    const difficultySelect = document.getElementById('difficulty-select');
    const resetBoardBtn = document.getElementById('reset-board-btn');
    const resetAllBtn = document.getElementById('reset-all-btn');
    const soundToggleBtn = document.getElementById('sound-toggle-btn');

    // Modal elements
    const resultModal = document.getElementById('result-modal');
    const modalIconWrap = document.getElementById('modal-icon-wrap');
    const modalSymbol = document.getElementById('modal-symbol');
    const modalTitle = document.getElementById('modal-title');
    const modalSubtitle = document.getElementById('modal-subtitle');
    const modalPlayAgainBtn = document.getElementById('modal-play-again-btn');

    // Canvas elements
    const bgCanvas = document.getElementById('bg-canvas');
    const confettiCanvas = document.getElementById('confetti-canvas');

    // --- State Variables ---
    const PLAYER_X = 'X';
    const PLAYER_O = 'O';
    const WINNING_COMBINATIONS = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8], // Rows
        [0, 3, 6], [1, 4, 7], [2, 5, 8], // Columns
        [0, 4, 8], [2, 4, 6]             // Diagonals
    ];

    let boardState = Array(9).fill(null);
    let currentPlayer = PLAYER_X;
    let gameActive = true;
    let gameMode = 'pvp'; // 'pvp' or 'ai'
    let aiDifficulty = 'impossible'; // 'easy', 'medium', 'impossible'
    let soundEnabled = true;

    let scores = {
        X: 0,
        O: 0,
        ties: 0
    };

    // --- Web Audio API Audio Synthesizer ---
    let audioCtx = null;

    function initAudio() {
        if (!audioCtx) {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            if (AudioContext) {
                audioCtx = new AudioContext();
            }
        }
    }

    function playTone(freq, type = 'sine', duration = 0.15, volume = 0.1) {
        if (!soundEnabled) return;
        initAudio();
        if (!audioCtx) return;

        try {
            if (audioCtx.state === 'suspended') {
                audioCtx.resume();
            }

            const osc = audioCtx.createOscillator();
            const gain = audioCtx.createGain();

            osc.type = type;
            osc.frequency.setValueAtTime(freq, audioCtx.currentTime);

            gain.gain.setValueAtTime(volume, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + duration);

            osc.connect(gain);
            gain.connect(audioCtx.destination);

            osc.start();
            osc.stop(audioCtx.currentTime + duration);
        } catch (e) {
            console.error("Audio error:", e);
        }
    }

    function playSoundEffect(effectName) {
        if (!soundEnabled) return;

        switch (effectName) {
            case 'click':
                playTone(400, 'sine', 0.05, 0.05);
                break;
            case 'moveX':
                playTone(523.25, 'sine', 0.12, 0.15); // C5
                setTimeout(() => playTone(659.25, 'sine', 0.15, 0.15), 50); // E5
                break;
            case 'moveO':
                playTone(392.00, 'triangle', 0.12, 0.15); // G4
                setTimeout(() => playTone(329.63, 'triangle', 0.15, 0.15), 50); // E4
                break;
            case 'win':
                // Melodic chord: C5 -> E5 -> G5 -> C6
                playTone(523.25, 'triangle', 0.2, 0.15);
                setTimeout(() => playTone(659.25, 'triangle', 0.2, 0.15), 100);
                setTimeout(() => playTone(783.99, 'triangle', 0.2, 0.15), 200);
                setTimeout(() => playTone(1046.50, 'triangle', 0.35, 0.2), 300);
                break;
            case 'draw':
                // Descending minor chord
                playTone(440.00, 'sawtooth', 0.2, 0.08); // A4
                setTimeout(() => playTone(415.30, 'sawtooth', 0.2, 0.08), 120); // G#4
                setTimeout(() => playTone(392.00, 'sawtooth', 0.3, 0.08), 240); // G4
                break;
        }
    }

    // --- Background Particle System ---
    let particles = [];
    let bgCtx = bgCanvas ? bgCanvas.getContext('2d') : null;

    function resizeBgCanvas() {
        if (!bgCanvas) return;
        bgCanvas.width = window.innerWidth;
        bgCanvas.height = window.innerHeight;
    }

    class Particle {
        constructor() {
            this.x = Math.random() * bgCanvas.width;
            this.y = Math.random() * bgCanvas.height;
            this.radius = Math.random() * 2 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.color = Math.random() > 0.5 ? 'rgba(0, 240, 255, ' : 'rgba(255, 0, 127, ';
            this.alpha = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0) this.x = bgCanvas.width;
            if (this.x > bgCanvas.width) this.x = 0;
            if (this.y < 0) this.y = bgCanvas.height;
            if (this.y > bgCanvas.height) this.y = 0;
        }

        draw() {
            bgCtx.beginPath();
            bgCtx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            bgCtx.fillStyle = this.color + this.alpha + ')';
            bgCtx.shadowBlur = 8;
            bgCtx.shadowColor = this.color + '0.8)';
            bgCtx.fill();
            bgCtx.shadowBlur = 0;
        }
    }

    function initBgParticles() {
        if (!bgCanvas || !bgCtx) return;
        resizeBgCanvas();
        particles = [];
        const count = Math.min(Math.floor(window.innerWidth / 20), 40);
        for (let i = 0; i < count; i++) {
            particles.push(new Particle());
        }
    }

    function animateBgParticles() {
        if (!bgCanvas || !bgCtx) return;
        bgCtx.clearRect(0, 0, bgCanvas.width, bgCanvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animateBgParticles);
    }

    // --- Confetti System ---
    let confettiParticles = [];
    let confettiCtx = confettiCanvas ? confettiCanvas.getContext('2d') : null;
    let confettiAnimationId = null;

    function resizeConfettiCanvas() {
        if (!confettiCanvas) return;
        const rect = confettiCanvas.parentElement.getBoundingClientRect();
        confettiCanvas.width = rect.width;
        confettiCanvas.height = rect.height;
    }

    class Confetti {
        constructor(color) {
            this.x = confettiCanvas.width / 2;
            this.y = confettiCanvas.height / 2;
            this.vx = (Math.random() - 0.5) * 12;
            this.vy = (Math.random() - 0.7) * 12;
            this.radius = Math.random() * 5 + 3;
            this.color = color;
            this.alpha = 1;
            this.gravity = 0.25;
            this.friction = 0.96;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotSpeed = (Math.random() - 0.5) * 0.2;
        }

        update() {
            this.vx *= this.friction;
            this.vy *= this.friction;
            this.vy += this.gravity;
            this.x += this.vx;
            this.y += this.vy;
            this.rotation += this.rotSpeed;
            this.alpha -= 0.015;
        }

        draw() {
            confettiCtx.save();
            confettiCtx.translate(this.x, this.y);
            confettiCtx.rotate(this.rotation);
            confettiCtx.fillStyle = this.color;
            confettiCtx.globalAlpha = Math.max(this.alpha, 0);
            confettiCtx.fillRect(-this.radius, -this.radius, this.radius * 2, this.radius * 2);
            confettiCtx.restore();
        }
    }

    function triggerConfetti(winningSymbol) {
        if (!confettiCanvas || !confettiCtx) return;
        resizeConfettiCanvas();
        confettiParticles = [];
        
        const palette = winningSymbol === PLAYER_X 
            ? ['#00f0ff', '#0099ab', '#ffffff', '#80f7ff'] 
            : ['#ff007f', '#b30059', '#ffffff', '#ff80bf'];

        for (let i = 0; i < 70; i++) {
            const color = palette[Math.floor(Math.random() * palette.length)];
            confettiParticles.push(new Confetti(color));
        }

        if (confettiAnimationId) cancelAnimationFrame(confettiAnimationId);
        
        function loop() {
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
            confettiParticles.forEach((p, idx) => {
                p.update();
                p.draw();
                if (p.alpha <= 0) confettiParticles.splice(idx, 1);
            });

            if (confettiParticles.length > 0) {
                confettiAnimationId = requestAnimationFrame(loop);
            }
        }
        loop();
    }

    // --- Game Logic ---
    function initGame() {
        boardState = Array(9).fill(null);
        currentPlayer = PLAYER_X;
        gameActive = true;

        // Reset Board UI
        cellElements.forEach(cell => {
            cell.textContent = '';
            cell.className = 'cell';
            cell.removeAttribute('disabled');
        });

        hideWinningLine();
        updateTurnDisplay();
        updateBoardTurnClass();
        loadScores();
    }

    function updateTurnDisplay() {
        if (!gameActive) return;

        if (currentPlayer === PLAYER_X) {
            turnIndicatorText.innerHTML = `Player <span class="accent-x">X</span>'s Turn`;
            cardX.classList.add('active-turn');
            cardO.classList.remove('active-turn');
        } else {
            const name = gameMode === 'ai' ? 'AI (O)' : 'Player O';
            turnIndicatorText.innerHTML = `${name}'s Turn`;
            cardO.classList.add('active-turn');
            cardX.classList.remove('active-turn');
        }
    }

    function updateBoardTurnClass() {
        boardElement.classList.remove('x-turn', 'o-turn');
        if (gameActive) {
            boardElement.classList.add(currentPlayer === PLAYER_X ? 'x-turn' : 'o-turn');
        }
    }

    function handleCellClick(e) {
        const cell = e.target;
        const cellIndex = parseInt(cell.getAttribute('data-cell-index'));

        if (boardState[cellIndex] !== null || !gameActive) return;

        // In AI mode, block input if it's AI turn
        if (gameMode === 'ai' && currentPlayer === PLAYER_O) return;

        makeMove(cellIndex, currentPlayer);

        if (gameActive && gameMode === 'ai' && currentPlayer === PLAYER_O) {
            // Trigger AI move with a natural tiny delay
            boardElement.style.pointerEvents = 'none';
            setTimeout(() => {
                const aiMove = getBestAIMove();
                if (aiMove !== null && gameActive) {
                    makeMove(aiMove, PLAYER_O);
                }
                boardElement.style.pointerEvents = 'all';
            }, 400);
        }
    }

    function makeMove(index, player) {
        boardState[index] = player;
        const cell = cellElements[index];
        cell.textContent = player;
        cell.classList.add(player.toLowerCase());

        playSoundEffect(player === PLAYER_X ? 'moveX' : 'moveO');

        const winResult = checkWin(boardState, player);

        if (winResult) {
            handleWin(player, winResult);
        } else if (checkTie(boardState)) {
            handleDraw();
        } else {
            currentPlayer = currentPlayer === PLAYER_X ? PLAYER_O : PLAYER_X;
            updateTurnDisplay();
            updateBoardTurnClass();
        }
    }

    function checkWin(board, player) {
        for (let combo of WINNING_COMBINATIONS) {
            const [a, b, c] = combo;
            if (board[a] === player && board[b] === player && board[c] === player) {
                return combo;
            }
        }
        return null;
    }

    function checkTie(board) {
        return board.every(cell => cell !== null);
    }

    function handleWin(winner, winningCombo) {
        gameActive = false;
        scores[winner]++;
        saveScores();
        updateScoreboard();

        // Highlight cells
        winningCombo.forEach(idx => {
            cellElements[idx].classList.add(`win-highlight-${winner.toLowerCase()}`);
        });

        // Draw animated strike line
        drawWinningLine(winningCombo, winner);

        playSoundEffect('win');

        // Show modal after delay
        setTimeout(() => {
            showModal(winner, winningCombo);
        }, 700);
    }

    function handleDraw() {
        gameActive = false;
        scores.ties++;
        saveScores();
        updateScoreboard();

        playSoundEffect('draw');

        setTimeout(() => {
            showModal('TIE');
        }, 500);
    }

    // --- Dynamic Winning Line Calculation ---
    function drawWinningLine(combo, winner) {
        const [a, , c] = combo;
        const cellA = cellElements[a].getBoundingClientRect();
        const cellC = cellElements[c].getBoundingClientRect();
        const boardRect = boardElement.getBoundingClientRect();

        const x1 = cellA.left + cellA.width / 2 - boardRect.left;
        const y1 = cellA.top + cellA.height / 2 - boardRect.top;
        const x2 = cellC.left + cellC.width / 2 - boardRect.left;
        const y2 = cellC.top + cellC.height / 2 - boardRect.top;

        const distance = Math.hypot(x2 - x1, y2 - y1);
        const angle = Math.atan2(y2 - y1, x2 - x1) * (180 / Math.PI);

        winningLine.className = `winning-line line-${winner.toLowerCase()}`;
        winningLine.style.top = `${y1}px`;
        winningLine.style.left = `${x1}px`;
        winningLine.style.width = '0px';
        winningLine.style.transform = `rotate(${angle}deg)`;
        winningLine.style.opacity = '1';

        // Trigger transition
        setTimeout(() => {
            winningLine.style.width = `${distance}px`;
        }, 20);
    }

    function hideWinningLine() {
        winningLine.style.opacity = '0';
        winningLine.style.width = '0px';
    }

    // --- Modal Handler ---
    function showModal(result, winningCombo = null) {
        resultModal.classList.remove('hidden');

        if (result === 'TIE') {
            modalIconWrap.style.borderColor = 'var(--color-tie)';
            modalSymbol.textContent = '=';
            modalSymbol.style.color = 'var(--color-tie)';
            modalTitle.textContent = "IT'S A DRAW!";
            modalSubtitle.textContent = "Equally matched cyber minds. Nobody surrenders!";
        } else {
            const isX = result === PLAYER_X;
            const color = isX ? 'var(--color-x)' : 'var(--color-o)';
            modalIconWrap.style.borderColor = color;
            modalSymbol.textContent = result;
            modalSymbol.style.color = color;

            if (gameMode === 'ai') {
                if (result === PLAYER_X) {
                    modalTitle.textContent = "YOU DEFEATED THE AI!";
                    modalSubtitle.textContent = "Human intelligence reigns supreme!";
                } else {
                    modalTitle.textContent = "AI OUTSMARTED YOU!";
                    modalSubtitle.textContent = "The matrix wins this round. Challenge again!";
                }
            } else {
                modalTitle.textContent = `PLAYER ${result} WINS!`;
                modalSubtitle.textContent = "Spectacular tactics and flawless execution!";
            }

            triggerConfetti(result);
        }
    }

    function hideModal() {
        resultModal.classList.add('hidden');
    }

    // --- AI Engine (Minimax + Difficulty Modes) ---
    function getBestAIMove() {
        const availableIndices = boardState
            .map((val, idx) => val === null ? idx : null)
            .filter(val => val !== null);

        if (availableIndices.length === 0) return null;

        if (aiDifficulty === 'easy') {
            // Random moves
            return availableIndices[Math.floor(Math.random() * availableIndices.length)];
        } 
        
        if (aiDifficulty === 'medium') {
            // 50% minimax, 50% random / quick win check
            if (Math.random() > 0.5) {
                return minimax(boardState, PLAYER_O, 0).index;
            }
            // Quick check if AI can win or needs to block
            for (let idx of availableIndices) {
                const tempState = [...boardState];
                tempState[idx] = PLAYER_O;
                if (checkWin(tempState, PLAYER_O)) return idx;
            }
            for (let idx of availableIndices) {
                const tempState = [...boardState];
                tempState[idx] = PLAYER_X;
                if (checkWin(tempState, PLAYER_X)) return idx;
            }
            return availableIndices[Math.floor(Math.random() * availableIndices.length)];
        }

        // Impossible Mode -> Unbeatable Minimax
        return minimax(boardState, PLAYER_O, 0).index;
    }

    function minimax(newBoard, player, depth) {
        const availSpots = newBoard
            .map((val, idx) => val === null ? idx : null)
            .filter(val => val !== null);

        if (checkWin(newBoard, PLAYER_X)) {
            return { score: -10 + depth };
        } else if (checkWin(newBoard, PLAYER_O)) {
            return { score: 10 - depth };
        } else if (availSpots.length === 0) {
            return { score: 0 };
        }

        const moves = [];

        for (let i = 0; i < availSpots.length; i++) {
            const move = {};
            move.index = availSpots[i];
            newBoard[availSpots[i]] = player;

            if (player === PLAYER_O) {
                const result = minimax(newBoard, PLAYER_X, depth + 1);
                move.score = result.score;
            } else {
                const result = minimax(newBoard, PLAYER_O, depth + 1);
                move.score = result.score;
            }

            newBoard[availSpots[i]] = null;
            moves.push(move);
        }

        let bestMove;
        if (player === PLAYER_O) {
            let bestScore = -10000;
            for (let i = 0; i < moves.length; i++) {
                if (moves[i].score > bestScore) {
                    bestScore = moves[i].score;
                    bestMove = i;
                }
            }
        } else {
            let bestScore = 10000;
            for (let i = 0; i < moves.length; i++) {
                if (moves[i].score < bestScore) {
                    bestScore = moves[i].score;
                    bestMove = i;
                }
            }
        }

        return moves[bestMove];
    }

    // --- Score Persistence ---
    function saveScores() {
        try {
            localStorage.setItem('neon_ttt_scores', JSON.stringify(scores));
        } catch (e) {
            console.warn('LocalStorage unavailable');
        }
    }

    function loadScores() {
        try {
            const saved = localStorage.getItem('neon_ttt_scores');
            if (saved) {
                scores = JSON.parse(saved);
            }
        } catch (e) {
            console.warn('LocalStorage failed to read');
        }
        updateScoreboard();
    }

    function updateScoreboard() {
        scoreXElement.textContent = scores.X;
        scoreOElement.textContent = scores.O;
        scoreTiesElement.textContent = scores.ties;
    }

    function resetScores() {
        scores = { X: 0, O: 0, ties: 0 };
        saveScores();
        updateScoreboard();
        playSoundEffect('click');
    }

    // --- Mode & Difficulty Switchers ---
    function setGameMode(mode) {
        if (gameMode === mode) return;
        gameMode = mode;
        playSoundEffect('click');

        if (gameMode === 'pvp') {
            modePvpBtn.classList.add('active');
            modePvpBtn.setAttribute('aria-selected', 'true');
            modeAiBtn.classList.remove('active');
            modeAiBtn.setAttribute('aria-selected', 'false');
            aiDifficultyContainer.classList.add('hidden');
            playerOName.textContent = 'Player O';
        } else {
            modeAiBtn.classList.add('active');
            modeAiBtn.setAttribute('aria-selected', 'true');
            modePvpBtn.classList.remove('active');
            modePvpBtn.setAttribute('aria-selected', 'false');
            aiDifficultyContainer.classList.remove('hidden');
            playerOName.textContent = 'Cyber AI';
        }

        initGame();
    }

    // --- Event Listeners ---
    cellElements.forEach(cell => {
        cell.addEventListener('click', handleCellClick);
    });

    modePvpBtn.addEventListener('click', () => setGameMode('pvp'));
    modeAiBtn.addEventListener('click', () => setGameMode('ai'));

    difficultySelect.addEventListener('change', (e) => {
        aiDifficulty = e.target.value;
        playSoundEffect('click');
        initGame();
    });

    resetBoardBtn.addEventListener('click', () => {
        playSoundEffect('click');
        initGame();
    });

    resetAllBtn.addEventListener('click', () => {
        resetScores();
        initGame();
    });

    modalPlayAgainBtn.addEventListener('click', () => {
        playSoundEffect('click');
        hideModal();
        initGame();
    });

    soundToggleBtn.addEventListener('click', () => {
        soundEnabled = !soundEnabled;
        soundToggleBtn.classList.toggle('muted', !soundEnabled);
        soundToggleBtn.querySelector('i').className = soundEnabled ? 'fa-solid fa-volume-high' : 'fa-solid fa-volume-xmark';
        if (soundEnabled) playSoundEffect('click');
    });

    // Keyboard Accessibility
    boardElement.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            if (document.activeElement.classList.contains('cell')) {
                document.activeElement.click();
            }
        }
    });

    // Window Resize Handling
    window.addEventListener('resize', () => {
        resizeBgCanvas();
        resizeConfettiCanvas();
    });

    // --- Initialization Call ---
    initBgParticles();
    animateBgParticles();
    initGame();
});
