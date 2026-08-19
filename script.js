const canvas = document.getElementById("mazeCanvas");
const ctx = canvas.getContext("2d");
const mainBody = document.getElementById("mainBody");

// STATE ENGINE UTAMA
let currentMode = 'normal'; 
let gridSize = 15; 
let cellSize = canvas.width / gridSize;
let grid = [];
let level = 1;
let score = 0;
let coins = 0;
// Data Entitas Pemain
let player = { x: 1, y: 1, hp: 100, oxygen: 100, speedBoost: false, color: "#00d2ff", sizeFactor: 1, gravityY: 0 };
let player2 = { x: 1, y: 1, active: false, color: "#ff007f" }; 

// Inventori & State Mekanis
let keyItem = { x: 0, y: 0, collected: false };
let exitGate = { x: 0, y: 0 };
let bombs = 3;
let activeHint = false;
let hintTimer = 0;
let globalTimer = 0;
// Penampung Array untuk Fitur Dinamis
let enemies = [];          
let portals = [];          
let traps = [];            
let speedBoostItems = [];  
let coinsList = [];        
let ghostRecord = [];      
let ghostPlayback = [];    

// Variabel Lingkungan & Cuaca Terintegrasi
let waterLevel = 0;        
let activeColorMode = "RGB"; 
let playerColorIndex = 0;
const colorArray = ["#00d2ff", "#ff007f", "#ffeb3b"];
let screenRotation = 0;    
let magnetPolarity = 1;    
let audioCtx = null;       
function playSynthTone(freq, type="sine", duration=0.1) {
    try {
        if(!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        let osc = audioCtx.createOscillator();
        let gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.value = freq;
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.00001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch(e){}
}
function switchMode(mode) {
    currentMode = mode;
    document.querySelectorAll("#controlsPanel button").forEach(b => b.classList.remove("active-mode"));
    
    if(mode === 'normal') document.getElementById("btnNormal").classList.add("active-mode");
    if(mode === 'horor') document.getElementById("btnHoror").classList.add("active-mode");
    if(mode === 'multi') document.getElementById("btnMulti").classList.add("active-mode");
    if(mode === 'scifi') document.getElementById("btnSciFi").classList.add("active-mode");
    if(mode === 'eksperimen') document.getElementById("btnEksperimen").classList.add("active-mode");
    if(mode === 'raycast') document.getElementById("btnRaycast").classList.add("active-mode");
    if(mode === 'alam') document.getElementById("btnAlam").classList.add("active-mode");
    if(mode === 'gila') document.getElementById("btnGila").classList.add("active-mode");

    player2.active = (mode === 'multi');
    mainBody.classList.remove("glitch-active");
    canvas.style.transform = "rotate(0deg)";
    screenRotation = 0;

    let telemetry = document.getElementById("telemetryData");
    if(mode === 'normal') telemetry.innerHTML = "Mode: 1-4 Klasik<br>Algoritma: DFS Generator<br>Sistem: Jalur Terjamin";
    if(mode === 'horor') telemetry.innerHTML = "Mode: 5-8 Horor<br>Fitur: Fog of War aktif<br>Bahaya: Perangkap Duri";
    if(mode === 'multi') telemetry.innerHTML = "Mode: 9 Multiplayer<br>P1: WASD (Biru)<br>P2: Panah (Pink)";
    if(mode === 'scifi') telemetry.innerHTML = "Mode: 10-14 Sci-Fi<br>Fitur: Obor Dinamis<br>Radar: A* Solver Path";
    if(mode === 'eksperimen') telemetry.innerHTML = "Mode: 15-20 Dimensi<br>Fitur: Ruang Non-Euclid<br>Mekanik: Klon Objek";
    if(mode === 'raycast') telemetry.innerHTML = "Mode: 21 Pseudo-3D<br>Engine: Raycast Doom 93<br>Visual: Proyeksi Linear";
    if(mode === 'alam') telemetry.innerHTML = "Mode: 22-26 Alam/Melodi<br>Kondisi: Air Pasang Surut<br>Audio: Web Synth API";
    if(mode === 'gila') telemetry.innerHTML = "Mode: 27-37 Ekstrem<br>Mekanik: Balik Layar<br>Dunia: Living Sentient";

    playSynthTone(440, "triangle", 0.2);
    initGame();
}
function initGame() {
    gridSize = 11 + (Math.floor(level / 2) * 2); 
    if(gridSize > 25) gridSize = 25; 
    cellSize = canvas.width / gridSize;

    grid = Array(gridSize).fill().map(() => Array(gridSize).fill(1));

    let stack = [{x: 1, y: 1}];
    grid[1][1] = 0;

    while (stack.length > 0) {
        let current = stack[stack.length - 1];
        let neighbors = [];
        let dirs = [{x:0, y:-2}, {x:0, y:2}, {x:-2, y:0}, {x:2, y:0}];

        for (let d of dirs) {
            let nx = current.x + d.x, ny = current.y + d.y;
            if (nx > 0 && nx < gridSize - 1 && ny > 0 && ny < gridSize - 1 && grid[ny][nx] === 1) {
                neighbors.push({x: nx, y: ny, dir: d});
            }
        }

        if (neighbors.length > 0) {
            let next = neighbors[Math.floor(Math.random() * neighbors.length)];
            grid[current.y + next.dir.y/2][current.x + next.dir.x/2] = 0;
            grid[next.y][next.x] = 0;
            stack.push({x: next.x, y: next.y});
        } else {
            stack.pop();
        }
    }
    player.x = 1; player.y = 1;
    player.hp = 100; player.oxygen = 100;
    if(player2.active) { player2.x = 1; player2.y = 2; grid[2][1] = 0; }
    
    exitGate.x = gridSize - 2;
    exitGate.y = gridSize - 2;
    grid[exitGate.y][exitGate.x] = 0;

    keyItem.collected = false;
    let keyPlaced = false;
    while(!keyPlaced) {
        let rx = Math.floor(Math.random() * (gridSize - 2)) + 1;
        let ry = Math.floor(Math.random() * (gridSize - 2)) + 1;
        if(grid[ry][rx] === 0 && (rx !== 1 || ry !== 1)) {
            keyItem.x = rx; keyItem.y = ry;
            keyPlaced = true;
        }
    }

    enemies = []; traps = []; speedBoostItems = []; coinsList = []; portals = [];
    waterLevel = 0;
    ghostPlayback = [...ghostRecord];
    ghostRecord = [];
    for(let y=1; y<gridSize-1; y++) {
        for(let x=1; x<gridSize-1; x++) {
            if(grid[y][x] === 0 && (x !== 1 || y !== 1) && (x !== exitGate.x || y !== exitGate.y)) {
                let rand = Math.random();
                if(rand < 0.08) coinsList.push({x: x, y: y}); 
                else if(rand < 0.12 && traps.length < 4) traps.push({x: x, y: y, active: false, timer: Math.random()*60}); 
                else if(rand < 0.15 && speedBoostItems.length < 2) speedBoostItems.push({x: x, y: y, active: true}); 
            }
        }
    }

    enemies.push({x: exitGate.x, y: 1, dirX: -1, dirY: 0, speedTimer: 0});
    
    if(gridSize > 13) {
        portals.push({x: 1, y: gridSize-2});
        portals.push({x: gridSize-2, y: 1});
        grid[gridSize-2][1] = 0;
        grid[1][gridSize-2] = 0;
    }

    updateHUD();
}
function updateHUD() {
    document.getElementById("txtLevel").innerText = level;
    document.getElementById("txtScore").innerText = score;
    document.getElementById("txtCoins").innerText = coins;
    document.getElementById("hpBar").style.width = player.hp + "%";
    document.getElementById("oxygenBar").style.width = player.oxygen + "%";
    document.getElementById("bombBar").style.width = (bombs / 5 * 100) + "%";
}

function buyUpgrade(type) {
    if(type === 'speed' && coins >= 5) { coins -= 5; player.speedBoost = true; setTimeout(() => player.speedBoost = false, 15000); }
    else if(type === 'radar' && coins >= 3) { coins -= 3; activeHint = true; hintTimer = 300; }
    else if(type === 'bomb' && bombs < 5 && coins >= 2) { coins -= 2; bombs++; }
    else if(type === 'hp' && coins >= 4) { coins -= 4; player.hp = Math.min(100, player.hp + 40); }
    else { alert("Koin tidak cukup atau kapasitas penuh!"); }
    updateHUD();
    playSynthTone(600, "square", 0.15);
}
function moveEntity(entity, dx, dy, isPlayer1=true) {
    let nx = entity.x + dx;
    let ny = entity.y + dy;

    if(currentMode === 'eksperimen') {
        if(nx < 0) nx = gridSize - 1;
        if(nx >= gridSize) nx = 0;
        if(ny < 0) ny = gridSize - 1;
        if(ny >= gridSize) nx = 0;
    }

    if(nx >= 0 && nx < gridSize && ny >= 0 && ny < gridSize) {
        if(grid[ny][nx] === 1) {
            if(currentMode === 'gila' && player.hp > 15) {
                grid[ny][nx] = 0;
                player.hp -= 10;
                playSynthTone(180, "sawtooth", 0.2);
                updateHUD();
            } else return;
        }

        entity.x = nx;
        entity.y = ny;
        
        if(isPlayer1) {
            playSynthTone(330, "sine", 0.05);
            ghostRecord.push({x: nx, y: ny});
        }
    }
    if(isPlayer1) {
        portals.forEach((p, idx) => {
            if(player.x === p.x && player.y === p.y) {
                let otherPortal = portals[idx === 0 ? 1 : 0];
                player.x = otherPortal.x;
                player.y = otherPortal.y;
                playSynthTone(800, "triangle", 0.3);
            }
        });

        coinsList = coinsList.filter(c => {
            if(player.x === c.x && player.y === c.y) {
                coins++; score += 10;
                updateHUD();
                playSynthTone(988, "sine", 0.1);
                return false;
            }
            return true;
        });

        speedBoostItems = speedBoostItems.filter(s => {
            if(player.x === s.x && player.y === s.y) {
                player.speedBoost = true;
                score += 15;
                setTimeout(() => player.speedBoost = false, 5000);
                playSynthTone(1200, "sine", 0.2);
                return false;
            }
            return true;
        });

        if(player.x === keyItem.x && player.y === keyItem.y && !keyItem.collected) {
            keyItem.collected = true;
            score += 50;
            document.getElementById("txtStatus").innerText = "KUNCI DIDAPAT!";
            playSynthTone(587, "sine", 0.3);
        }

        if(player.x === exitGate.x && player.y === exitGate.y) {
            if(keyItem.collected) {
                level++; score += 100;
                document.getElementById("txtStatus").innerText = "LEVEL SELESAI!";
                playSynthTone(1046, "sine", 0.4);
                initGame();
            } else {
                document.getElementById("txtStatus").innerText = "BUTUH KUNCI!";
                playSynthTone(220, "sawtooth", 0.25);
            }
        }
    }
}
document.addEventListener("keydown", (e) => {
    let dx = 0, dy = 0;
    let dX2 = 0, dY2 = 0;
    let mult = magnetPolarity;

    if (e.key === "ArrowUp" || e.key === "w") { dy = -1 * mult; }
    if (e.key === "ArrowDown" || e.key === "s") { dy = 1 * mult; }
    if (e.key === "ArrowLeft" || e.key === "a") { dx = -1 * mult; }
    if (e.key === "ArrowRight" || e.key === "d") { dx = 1 * mult; }

    if(player2.active) {
        if (e.key === "i") dY2 = -1;
        if (e.key === "k") dY2 = 1;
        if (e.key === "j") dX2 = -1;
        if (e.key === "l") dX2 = 1;
    }

    if(dx !== 0 || dy !== 0) moveEntity(player, dx, dy, true);
    if(dX2 !== 0 || dY2 !== 0) moveEntity(player2, dX2, dY2, false);

    if(e.code === "Space" && bombs > 0) {
        bombs--;
        let bombDirs = [{x:0,y:-1},{x:0,y:1},{x:-1,y:0},{x:1,y:0}];
        bombDirs.forEach(bd => {
            let bx = player.x + bd.x; let by = player.y + bd.y;
            if(bx > 0 && bx < gridSize-1 && by > 0 && by < gridSize-1) { grid[by][bx] = 0; }
        });
        playSynthTone(120, "sawtooth", 0.4);
        updateHUD();
    }

    if(e.key === "h" || e.key === "H") { activeHint = !activeHint; hintTimer = 180; playSynthTone(700, "sine", 0.1); }
    if(e.key === "r" || e.key === "R") { initGame(); }
    
    if(e.key === "c" || e.key === "C") {
        playerColorIndex = (playerColorIndex + 1) % colorArray.length;
        player.color = colorArray[playerColorIndex];
        playSynthTone(500, "triangle", 0.05);
    }
});
function updateAI() {
    globalTimer++;
    
    enemies.forEach(enemy => {
        enemy.speedTimer++;
        if(enemy.speedTimer % 15 === 0) { 
            let nx = enemy.x + enemy.dirX; let ny = enemy.y + enemy.dirY;
            if(nx >= 0 && nx < gridSize && ny >= 0 && ny < gridSize && grid[ny][nx] === 0) {
                enemy.x = nx; enemy.y = ny;
            } else {
                let pDirs = [{x:1,y:0},{x:-1,y:0},{x:0,y:1},{x:0,y:-1}];
                let validDir = pDirs.filter(pd => grid[enemy.y+pd.y]?.[enemy.x+pd.x] === 0);
                if(validDir.length > 0) {
                    let chosen = validDir[Math.floor(Math.random() * validDir.length)];
                    enemy.dirX = chosen.x; enemy.dirY = chosen.y;
                }
            }
            if(enemy.x === player.x && enemy.y === player.y) {
                player.hp -= 25; playSynthTone(150, "sawtooth", 0.3);
                document.getElementById("txtStatus").innerText = "TERSERANG MUSUH!";
                if(player.hp <= 0) initGame();
                updateHUD();
            }
        }
    });

    traps.forEach(t => {
        t.timer--;
        if(t.timer <= 0) { t.active = !t.active; t.timer = t.active ? 90 : 150; }
        if(t.active && player.x === t.x && player.y === t.y) {
            player.hp -= 0.5; if(player.hp <= 0) initGame(); updateHUD();
        }
    });
    if(ghostPlayback.length > 0 && globalTimer % 10 === 0) {
        let step = ghostPlayback.shift();
        if(player.x === step.x && player.y === step.y) {
            player.hp -= 30; updateHUD(); playSynthTone(90, "sawtooth", 0.5);
        }
    }

    if(currentMode === 'alam') {
        if(globalTimer % 100 === 0 && waterLevel < canvas.height) { waterLevel += 15; }
        let playerPixelY = player.y * cellSize;
        if(canvas.height - waterLevel < playerPixelY) {
            player.oxygen = Math.max(0, player.oxygen - 0.4);
            if(player.oxygen <= 0) player.hp -= 0.5;
            if(player.hp <= 0) initGame(); updateHUD();
        } else {
            player.oxygen = Math.min(100, player.oxygen + 1); updateHUD();
        }
    }

    if(currentMode === 'gila' && globalTimer % 400 === 0) {
        let ry = Math.floor(Math.random()*(gridSize-2))+1;
        let rx = Math.floor(Math.random()*(gridSize-2))+1;
        if(grid[ry][rx] === 0 && (rx !== player.x || ry !== player.y)) { grid[ry][rx] = 1; }
    }

    if(currentMode === 'gila' && Math.random() < 0.02) {
        mainBody.classList.add("glitch-active");
        setTimeout(() => mainBody.classList.remove("glitch-active"), 150);
    }
}
function render() {
    updateAI();
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentMode === 'raycast') {
        renderRaycast3D();
    } else {
        renderTopDown2D();
    }
    requestAnimationFrame(render);
}

function renderTopDown2D() {
    for (let y = 0; y < gridSize; y++) {
        for (let x = 0; x < gridSize; x++) {
            if (grid[y][x] === 1) {
                ctx.fillStyle = (currentMode === 'gila') ? "#111" : "#222230"; ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize);
                ctx.strokeStyle = (currentMode === 'gila') ? "#ff0055" : "#3d3d5c"; ctx.lineWidth = 1; ctx.strokeRect(x * cellSize, y * cellSize, cellSize, cellSize);
            } else { ctx.fillStyle = "#050508"; ctx.fillRect(x * cellSize, y * cellSize, cellSize, cellSize); }
        }
    }
    traps.forEach(t => {
        ctx.fillStyle = t.active ? "#ff3333" : "#442222"; ctx.fillRect(t.x * cellSize + 4, t.y * cellSize + 4, cellSize - 8, cellSize - 8);
        if(t.active) { ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.moveTo(t.x*cellSize + cellSize/2, t.y*cellSize + 2); ctx.lineTo(t.x*cellSize + 2, t.y*cellSize + cellSize - 2); ctx.lineTo(t.x*cellSize + cellSize - 2, t.y*cellSize + cellSize - 2); ctx.fill(); }
    });
    speedBoostItems.forEach(s => { ctx.fillStyle = "#00ffcc"; ctx.beginPath(); ctx.moveTo(s.x*cellSize + cellSize/2, s.y*cellSize + 2); ctx.lineTo(s.x*cellSize + cellSize - 2, s.y*cellSize + cellSize/2); ctx.lineTo(s.x*cellSize + cellSize/2, s.y*cellSize + cellSize - 2); ctx.lineTo(s.x*2, s.y*cellSize + cellSize/2); ctx.fill(); });
    coinsList.forEach(c => { ctx.fillStyle = "#ffeb3b"; ctx.beginPath(); ctx.arc(c.x * cellSize + cellSize/2, c.y * cellSize + cellSize/2, cellSize/5, 0, Math.PI*2); ctx.fill(); });
    ctx.fillStyle = keyItem.collected ? "#00ff55" : "#004411"; ctx.fillRect(exitGate.x * cellSize + 4, exitGate.y * cellSize + 4, cellSize - 8, cellSize - 8);
    if (!keyItem.collected) { ctx.fillStyle = "#ffcc00"; ctx.beginPath(); ctx.arc(keyItem.x * cellSize + cellSize/2, keyItem.y * cellSize + cellSize/2, cellSize/3, 0, Math.PI*2); ctx.fill(); }
    portals.forEach(p => { ctx.strokeStyle = "#9b59b6"; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(p.x * cellSize + cellSize/2, p.y * cellSize + cellSize/2, cellSize/2.5, 0, Math.PI*2); ctx.stroke(); });
    if(player2.active) { ctx.fillStyle = player2.color; ctx.beginPath(); ctx.arc(player2.x * cellSize + cellSize/2, player2.y * cellSize + cellSize/2, cellSize/2.5, 0, Math.PI*2); ctx.fill(); }
    enemies.forEach(e => { ctx.fillStyle = "#ff003c"; ctx.shadowBlur = 8; ctx.shadowColor = "#ff003c"; ctx.fillRect(e.x * cellSize + 4, e.y * cellSize + 4, cellSize - 8, cellSize - 8); ctx.shadowBlur = 0; });
    if(activeHint && hintTimer > 0) { hintTimer--; ctx.strokeStyle = "rgba(241, 196, 15, 0.6)"; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(player.x * cellSize + cellSize/2, player.y * cellSize + cellSize/2); ctx.lineTo(keyItem.collected ? exitGate.x * cellSize + cellSize/2 : keyItem.x * cellSize + cellSize/2, keyItem.collected ? exitGate.y * cellSize + cellSize/2 : keyItem.y * cellSize + cellSize/2); ctx.stroke(); }
    ctx.fillStyle = player.color; ctx.shadowBlur = player.speedBoost ? 20 : 10; ctx.shadowColor = player.color; ctx.beginPath(); ctx.arc(player.x * cellSize + cellSize/2, player.y * cellSize + cellSize/2, (cellSize/2.5) * player.sizeFactor, 0, Math.PI*2); ctx.fill(); ctx.shadowBlur = 0;
    if(currentMode === 'horor' || currentMode === 'scifi') { let gradient = ctx.createRadialGradient(player.x * cellSize + cellSize/2, player.y * cellSize + cellSize/2, cellSize * 1, player.x * cellSize + cellSize/2, player.y * cellSize + cellSize/2, cellSize * 3); gradient.addColorStop(0, "rgba(0,0,0,0)"); gradient.addColorStop(1, "rgba(5,5,8,0.98)"); ctx.fillStyle = gradient; ctx.fillRect(0, 0, canvas.width, canvas.height); }
    if(currentMode === 'alam' && waterLevel > 0) { ctx.fillStyle = "rgba(52, 152, 219, 0.35)"; ctx.fillRect(0, canvas.height - waterLevel, canvas.width, waterLevel); }
}

function renderRaycast3D() {
    let fov = Math.PI / 3; let numRays = canvas.width; let playerAngle = 0;
    let px = player.x * cellSize + cellSize/2; let py = player.y * cellSize + cellSize/2;
    ctx.fillStyle = "#11111a"; ctx.fillRect(0, 0, canvas.width, canvas.height/2);
    ctx.fillStyle = "#0c0c0e"; ctx.fillRect(0, canvas.height/2, canvas.width, canvas.height/2);
    for(let i=0; i<numRays; i++) {
        let rayAngle = (playerAngle - fov/2) + (i / numRays) * fov; let distance = 0; let hitWall = false;
        while(!hitWall && distance < canvas.width) {
            distance += 2; let checkX = px + Math.cos(rayAngle) * distance; let checkY = py + Math.sin(rayAngle) * distance;
            let gridX = Math.floor(checkX / cellSize); let gridY = Math.floor(checkY / cellSize);
            if(gridX >= 0 && gridX < gridSize && gridY >= 0 && gridY < gridSize) { if(grid[gridY][gridX] === 1) { hitWall = true; } } else { break; }
        }
        let wallHeight = Math.min(canvas.height, (cellSize * canvas.height) / (distance * Math.cos(rayAngle - playerAngle)));
        let colorIntensity = Math.max(20, Math.floor(180 - (distance * 0.4))); ctx.fillStyle = `rgb(${colorIntensity/2}, ${colorIntensity}, ${colorIntensity + 40})`;
        ctx.fillRect(i, (canvas.height - wallHeight)/2, 1, wallHeight);
    }
    ctx.fillStyle = "rgba(0, 210, 255, 0.8)"; ctx.font = "bold 14px monospace"; ctx.fillText("3D ENGINE AKTIF", 20, 40);
}

// Mulai Game Utama
initGame();
render();
