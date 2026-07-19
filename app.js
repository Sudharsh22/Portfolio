/**
 * ==========================================================================
 * SUDHARSSHANA R. PORTFOLIO SCROLL CONTROLLER
 * Animations, Games, and simulations for a highly dramatic, stimulated portfolio.
 * ==========================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  initBackgroundBinary();
  initCollapsibleTerminal();
  initAegisVision();
  initCodeInsights();
  initGravitasEngine();
  initIotDistribution();
  initLLMTransformer();
  initDsaSimulator();
  initCollapsibleContact();
});

/* ==========================================================================
   1. BACKGROUND BINARY RAIN ANIMATION
   ========================================================================== */
function initBackgroundBinary() {
  const canvas = document.getElementById('binary-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const charArr = ['0', '1'];
  const fontSize = 14;
  const columns = canvas.width / fontSize;
  const rainDrops = [];

  for (let x = 0; x < columns; x++) {
    rainDrops[x] = Math.random() * -100;
  }

  function draw() {
    ctx.fillStyle = 'rgba(7, 9, 13, 0.08)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.fillStyle = '#1c2436';
    ctx.font = fontSize + 'px monospace';

    for (let i = 0; i < rainDrops.length; i++) {
      const text = charArr[Math.floor(Math.random() * charArr.length)];
      ctx.fillText(text, i * fontSize, rainDrops[i] * fontSize);

      if (rainDrops[i] * fontSize > canvas.height && Math.random() > 0.975) {
        rainDrops[i] = 0;
      }
      rainDrops[i]++;
    }
  }

  setInterval(draw, 30);

  window.addEventListener('resize', () => {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  });
}

/* ==========================================================================
   2. COLLAPSIBLE BOTTOM TERMINAL
   ========================================================================== */
function initCollapsibleTerminal() {
  const btnToggle = document.getElementById('btn-toggle-dock');
  const bodyWrap = document.getElementById('dock-body-wrap');
  const arrowEl = document.getElementById('dock-arrow');
  const cliInput = document.getElementById('cli-input');
  const cliBody = document.getElementById('cli-body');

  let isExpanded = false;

  btnToggle.addEventListener('click', () => {
    isExpanded = !isExpanded;
    bodyWrap.style.height = isExpanded ? '220px' : '0px';
    arrowEl.textContent = isExpanded ? '▼' : '▲';
    if (isExpanded) {
      cliInput.focus();
    }
  });

  // CLI Shell logic
  const commandHistory = [];
  let historyIndex = -1;

  cliInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const cmd = cliInput.value.trim();
      cliInput.value = '';
      if (cmd !== '') {
        commandHistory.push(cmd);
        historyIndex = commandHistory.length;
        processCmd(cmd);
      }
    } else if (e.key === 'ArrowUp') {
      if (historyIndex > 0) {
        historyIndex--;
        cliInput.value = commandHistory[historyIndex];
      }
    } else if (e.key === 'ArrowDown') {
      if (historyIndex < commandHistory.length - 1) {
        historyIndex++;
        cliInput.value = commandHistory[historyIndex];
      } else {
        historyIndex = commandHistory.length;
        cliInput.value = '';
      }
    }
  });

  function printLine(text, colorClass = '') {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    if (colorClass) line.classList.add(colorClass);
    line.innerHTML = text;
    cliBody.appendChild(line);
    cliBody.scrollTop = cliBody.scrollHeight;
  }

  function processCmd(cmd) {
    printLine(`sys-user:~$ ${cmd}`, 'text-secondary');
    const cleanCmd = cmd.toLowerCase().trim();

    switch (cleanCmd) {
      case 'help':
        printLine('Available CLI diagnostics routines:');
        printLine('  <span class="text-green">skills</span>      List system architecture stack');
        printLine('  <span class="text-green">experience</span>  Show Software Engineering Intern records');
        printLine('  <span class="text-green">projects</span>    Output key system builds');
        printLine('  <span class="text-green">contact</span>     Extract emails and profile coordinates');
        printLine('  <span class="text-green">clear</span>       Purge console log logs');
        break;
      case 'skills':
        printLine('Programming:  Python, Java (OOP), JavaScript, TypeScript');
        printLine('Frontend:     React, Next.js, HTML5, CSS3, Tailwind, Vite');
        printLine('Backend/DB:   FastAPI, Node.js, MongoDB, Supabase, SQL');
        printLine('AI & IoT:     YOLOv11, PyTorch, n8n Pipelines, ESP32, Twilio, MS Graph');
        break;
      case 'experience':
        printLine('SNS iNNovation Hub (Feb 2026 - Apr 2026):');
        printLine('  Software Engineering Intern.');
        printLine('  - Developed full-stack backend APIs and cloud automation modules.');
        printLine('  - Built custom flow routers and automated data integration nodes.');
        printLine('  - Managed deployment environments under Scrum sprints and code reviews.');
        break;
      case 'projects':
        printLine('01. AEGIS-Vision: Edge AI workplace safety detector.');
        printLine('02. Code Insights: LLM pipeline AST parser.');
        printLine('03. Gravitas Engine: Accretion disk physics canvas renderer.');
        printLine('04. LT Distribution: ESP32 IoT monitor pipeline.');
        break;
      case 'contact':
        printLine('<strong>-- Contact Vectors --</strong>');
        printLine('Email:     sudharssh2201@gmail.com');
        printLine('Phone:     +91 80720 29577');
        printLine('Location:  Coimbatore, Tamil Nadu');
        printLine('LinkedIn:  <a href="https://www.linkedin.com/in/sudharsshana-r/" target="_blank" style="color:var(--accent-orange)">linkedin.com/in/sudharsshana-r</a>');
        printLine('GitHub:    <a href="https://github.com/Sudharsh22" target="_blank" style="color:var(--accent-orange)">github.com/Sudharsh22</a>');
        break;
      case 'clear':
        cliBody.innerHTML = '';
        printLine('Terminal logs cleared.');
        break;
      default:
        printLine(`Command not found: ${cmd}. Type <span class="text-green">help</span>.`, 'text-red');
    }
  }
}

/* ==========================================================================
   3. AEGIS-VISION SCANNING SIMULATOR
   ========================================================================== */
function initAegisVision() {
  const canvas = document.getElementById('aegis-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const btnToggle = document.getElementById('btn-aegis-toggle');
  const btnScenario = document.getElementById('btn-aegis-scenario');
  const alertBox = document.getElementById('aegis-alert-box');
  const statusEl = document.getElementById('sys-aegis-status');

  let isScanning = true;
  let isCompliant = false; // Starts as non-compliant alert
  let workerX = 140;
  let dir = 1;

  btnToggle.addEventListener('click', () => {
    isScanning = !isScanning;
    btnToggle.textContent = isScanning ? 'STOP RADAR' : 'START RADAR';
    statusEl.textContent = isScanning ? 'Inference Active (4.2ms)' : 'Sensor Offline';
    statusEl.className = isScanning ? 'lbl-status text-green' : 'lbl-status text-red';
  });

  btnScenario.addEventListener('click', () => {
    isCompliant = !isCompliant;
    if (isCompliant) {
      alertBox.style.display = 'none';
      btnScenario.textContent = 'RESTORE ANOMALY';
    } else {
      btnScenario.textContent = 'SWAP SCENARIO';
    }
  });

  function drawWorker(x, y, compliant) {
    // Head / Helmet
    ctx.beginPath();
    ctx.arc(x, y - 40, 9, 0, Math.PI * 2);
    ctx.fillStyle = '#fbcfe8';
    ctx.fill();

    // Helmet
    ctx.beginPath();
    ctx.arc(x, y - 42, 11, Math.PI, 0);
    ctx.fillStyle = 'var(--status-amber)';
    ctx.fill();
    ctx.fillRect(x - 13, y - 42, 26, 2);

    // Torso Shirt / Vest
    ctx.fillStyle = compliant ? 'rgba(16, 185, 129, 0.8)' : '#334155';
    ctx.fillRect(x - 11, y - 31, 22, 38);

    if (compliant) {
      // Reflective stripes
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(x - 7, y - 31, 3, 38);
      ctx.fillRect(x + 4, y - 31, 3, 38);
      ctx.fillRect(x - 11, y - 18, 22, 3);
    }

    // Legs
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(x - 8, y + 7, 5, 28);
    ctx.fillRect(x + 3, y + 7, 5, 28);
  }

  function render() {
    requestAnimationFrame(render);
    ctx.fillStyle = '#07090d';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Safety restricted zone outline
    ctx.strokeStyle = 'rgba(217, 107, 67, 0.3)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(280, 100, 200, 180);
    ctx.fillStyle = 'rgba(217, 107, 67, 0.04)';
    ctx.fillRect(280, 100, 200, 180);
    
    ctx.font = '9px JetBrains Mono';
    ctx.fillStyle = 'var(--accent-orange)';
    ctx.fillText('🚧 ASSEMBLY CELL HAZARD ZONE', 290, 120);

    if (isScanning) {
      workerX += 0.7 * dir;
      if (workerX > 290 || workerX < 70) {
        dir *= -1;
      }
    }

    drawWorker(workerX, 190, isCompliant);

    // Bounding Box
    if (isScanning) {
      ctx.strokeStyle = isCompliant ? 'var(--status-green)' : 'var(--status-red)';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(workerX - 18, 140, 36, 85);

      ctx.fillStyle = isCompliant ? 'var(--status-green)' : 'var(--status-red)';
      ctx.fillRect(workerX - 18, 124, 76, 16);
      
      ctx.fillStyle = '#ffffff';
      ctx.font = '8px JetBrains Mono';
      ctx.fillText(isCompliant ? 'WORKER [OK]' : 'WORKER [FAIL]', workerX - 14, 135);

      if (!isCompliant && workerX > 250) {
        alertBox.style.display = 'block';
      } else if (isCompliant) {
        alertBox.style.display = 'none';
      }
    } else {
      alertBox.style.display = 'none';
    }
  }

  render();
}

/* ==========================================================================
   4. CODE INSIGHTS COMPILER INTERACTION
   ========================================================================== */
function initCodeInsights() {
  const btnScan = document.getElementById('btn-code-scan');
  const editor = document.getElementById('code-editor');
  const scoreVal = document.getElementById('code-score');
  const feedbackOut = document.getElementById('code-feedback-out');

  btnScan.addEventListener('click', () => {
    feedbackOut.textContent = '[SYSTEM INITIALIZING SCANNER]\nConnecting to AST parser...\nRunning LLM code audit model...';
    
    setTimeout(() => {
      const code = editor.value;
      let complexity = 'O(N)';
      let score = 96;
      let logs = [];

      // Check loops
      const matches = (code.match(/(for |while )/g) || []).length;
      if (matches > 1 && (code.includes('  for ') || code.includes('  while '))) {
        score = 62;
        complexity = 'O(N²) (Nested loops detected)';
        logs.push('- CRITICAL: Nested search iteration loops discovered. Recommend using hash tables.');
      }
      
      if (code.includes('global ')) {
        score -= 10;
        logs.push('- WARNING: global variable manipulation. Avoid side-effects.');
      }

      scoreVal.textContent = score;

      const output = `[AST ANALYZER REPORT]
Pipeline score rating: ${score}/100
Time Complexity: ${complexity}

${logs.length > 0 ? logs.join('\n') : '- Success: Structural profiles comply with SDE code guidelines.'}
\n[Pipeline Feed]: LLM prediction complete. Optimized code structure cached.`;

      // Typewriter
      let charIdx = 0;
      feedbackOut.textContent = '';
      function type() {
        if (charIdx < output.length) {
          feedbackOut.textContent += output.charAt(charIdx);
          charIdx++;
          feedbackOut.scrollTop = feedbackOut.scrollHeight;
          setTimeout(type, 10);
        }
      }
      type();

    }, 1000);
  });
}

/* ==========================================================================
   5. GRAVITAS ENGINE PHYSICS SIMULATOR
   ========================================================================== */
function initGravitasEngine() {
  const canvas = document.getElementById('gravitas-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const slideCount = document.getElementById('slide-particles');
  const slideMass = document.getElementById('slide-mass');
  const slideSpeed = document.getElementById('slide-speed');
  const btnReset = document.getElementById('btn-grav-reset');
  const btnRepel = document.getElementById('btn-grav-repel');
  const valFps = document.getElementById('grav-fps');
  const valCount = document.getElementById('grav-particles');
  const valMass = document.getElementById('grav-mass');

  let particles = [];
  let particleCount = parseInt(slideCount.value);
  let bhMass = parseFloat(slideMass.value) * 8000;
  let speedMult = parseFloat(slideSpeed.value);

  const centerX = canvas.width / 2;
  const centerY = canvas.height / 2;

  class OrbitParticle {
    constructor() {
      this.reset();
    }

    reset() {
      const r = Math.random() * 120 + 25;
      const theta = Math.random() * Math.PI * 2;
      this.x = centerX + Math.cos(theta) * r;
      this.y = centerY + Math.sin(theta) * r;

      // Keplerian Speed
      const speed = Math.sqrt(bhMass / r) * (0.85 + Math.random() * 0.3);
      this.vx = -Math.sin(theta) * speed;
      this.vy = Math.cos(theta) * speed;

      this.opacity = Math.random() * 0.55 + 0.45;
      this.size = Math.random() * 1.1 + 0.5;
    }

    update() {
      const dx = centerX - this.x;
      const dy = centerY - this.y;
      const dSqr = dx * dx + dy * dy;
      const dist = Math.sqrt(dSqr);

      if (dist < 10) {
        this.reset();
        return;
      }

      const f = bhMass / dSqr;
      this.vx += (dx / dist) * f * speedMult;
      this.vy += (dy / dist) * f * speedMult;

      this.x += this.vx * speedMult;
      this.y += this.vy * speedMult;
      this.vMag = Math.sqrt(this.vx * this.vx + this.vy * this.vy);
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      const b = Math.min(255, Math.floor(110 + this.vMag * 15));
      const g = Math.min(200, Math.floor(40 + this.vMag * 5));
      ctx.fillStyle = `rgba(${g}, ${110 + g / 2}, ${b}, ${this.opacity})`;
      ctx.fill();
    }
  }

  function build() {
    particles = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new OrbitParticle());
    }
  }

  build();

  // Control binds
  slideCount.addEventListener('input', (e) => {
    particleCount = parseInt(e.target.value);
    valCount.textContent = (particleCount / 1000).toFixed(0) + 'k';
    build();
  });

  slideMass.addEventListener('input', (e) => {
    bhMass = parseFloat(e.target.value) * 8000;
    valMass.textContent = e.target.value + 'M';
  });

  slideSpeed.addEventListener('input', (e) => {
    speedMult = parseFloat(e.target.value);
  });

  btnReset.addEventListener('click', () => {
    build();
  });

  btnRepel.addEventListener('click', () => {
    particles.forEach(p => {
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      p.vx = (dx / dist) * 7;
      p.vy = (dy / dist) * 7;
    });
  });

  let frames = 0;
  let lastFpsTime = performance.now();

  function loop(now) {
    requestAnimationFrame(loop);

    ctx.fillStyle = 'rgba(7, 9, 13, 0.25)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Event horizon
    ctx.beginPath();
    ctx.arc(centerX, centerY, 10, 0, Math.PI * 2);
    ctx.fillStyle = '#000000';
    ctx.fill();
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(46, 96, 199, 0.4)';
    ctx.stroke();

    particles.forEach(p => {
      p.update();
      p.draw();
    });

    frames++;
    if (now - lastFpsTime >= 1000) {
      valFps.textContent = frames;
      frames = 0;
      lastFpsTime = now;
    }
  }

  requestAnimationFrame(loop);
}

/* ==========================================================================
   6. IoT POWER LINE MONITOR AND ALERTS
   ========================================================================== */
function initIotDistribution() {
  const canvas = document.getElementById('iot-chart-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  const btnSpike = document.getElementById('btn-iot-spike');
  const btnDrop = document.getElementById('btn-iot-drop');
  const readVolt = document.getElementById('iot-volt-read');
  const readAmp = document.getElementById('iot-amp-read');
  const readTemp = document.getElementById('iot-temp-read');
  const smsFeed = document.getElementById('sms-feed');

  let points = [];
  const maxPts = 40;
  let targetVolt = 230;
  let targetAmp = 14.5;
  let targetTemp = 42.2;

  for (let i = 0; i < maxPts; i++) points.push(targetVolt);

  function pushSms(text) {
    const bubble = document.createElement('div');
    bubble.className = 'bubble sms-alert';
    bubble.textContent = `[Alert] ${text}`;
    smsFeed.appendChild(bubble);
    smsFeed.scrollTop = smsFeed.scrollHeight;
  }

  btnSpike.addEventListener('click', () => {
    targetTemp = 88.5;
    pushSms('NODE_04 temp reading: 88.5°C. Critical limit exceeded.');
    setTimeout(() => {
      targetTemp = 42.2;
    }, 5000);
  });

  btnDrop.addEventListener('click', () => {
    targetVolt = 42;
    targetAmp = 110.2;
    pushSms('Line ground fault drop: 42V, current: 110A. Break node active.');
    setTimeout(() => {
      targetVolt = 230;
      targetAmp = 14.5;
    }, 5000);
  });

  function draw() {
    ctx.fillStyle = '#040508';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    ctx.strokeStyle = '#171d2b';
    ctx.lineWidth = 0.5;
    for (let x = 0; x < canvas.width; x += 25) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }

    const n = (Math.random() - 0.5) * 4;
    points.push(targetVolt + n);
    points.shift();

    ctx.beginPath();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = targetVolt < 100 ? 'var(--status-red)' : 'var(--status-green)';
    
    const slice = canvas.width / maxPts;
    for (let i = 0; i < maxPts; i++) {
      const v = points[i];
      const y = canvas.height - ((v / 300) * (canvas.height - 20)) - 10;
      if (i === 0) ctx.moveTo(i * slice, y);
      else ctx.lineTo(i * slice, y);
    }
    ctx.stroke();

    // update text metrics
    readVolt.textContent = (targetVolt + (Math.random() - 0.5) * 2).toFixed(1) + ' V';
    readVolt.className = targetVolt < 100 ? 'text-red font-bold' : 'text-green font-bold';
    
    readAmp.textContent = (targetAmp + (Math.random() - 0.5) * 0.3).toFixed(1) + ' A';
    readTemp.textContent = (targetTemp + (Math.random() - 0.5) * 0.1).toFixed(1) + '°C';
  }

  setInterval(draw, 120);
}

/* ==========================================================================
   7. REDESIGNED INTERNSHIP DOCUMENT-TO-JSON TRANSFORMER
   ========================================================================== */
function initLLMTransformer() {
  const btnRun = document.getElementById('btn-run-transform');
  const transStatus = document.getElementById('trans-status');
  const jsonBox = document.getElementById('trans-json-box');
  const laserBar = document.getElementById('trans-laser-bar');

  if (!btnRun) return;

  const targetJson = `{
  "document_type": "INVOICE",
  "invoice_id": "8892A",
  "datetime": "2026-07-18T15:32:00Z",
  "client_entity": "ACME ROBOTICS CO.",
  "location": "Tamil Nadu, IN",
  "total_order_value": 14250.00,
  "ingest_workflow": "n8n_automated_graph",
  "export_destination": "Office_365_Excel"
}`;

  btnRun.addEventListener('click', () => {
    btnRun.disabled = true;
    transStatus.textContent = '⚡ RUNNING LLM SCANNER PIPELINE...';
    transStatus.className = 'text-orange animate-pulse';
    laserBar.style.display = 'block';

    // Animate scanning laser bar
    let laserPos = 10;
    let laserDir = 1.5;
    const laserInterval = setInterval(() => {
      laserPos += laserDir;
      if (laserPos > 90 || laserPos < 10) laserDir *= -1;
      laserBar.style.top = laserPos + '%';
    }, 20);

    setTimeout(() => {
      // Clear interval and hide laser
      clearInterval(laserInterval);
      laserBar.style.display = 'none';
      transStatus.textContent = '⚡ STREAMING PARSED NODE ENTITIES...';

      // Type JSON structure
      let idx = 0;
      jsonBox.textContent = '';
      function type() {
        if (idx < targetJson.length) {
          jsonBox.textContent += targetJson.charAt(idx);
          idx++;
          jsonBox.scrollTop = jsonBox.scrollHeight;
          setTimeout(type, 15);
        } else {
          transStatus.textContent = 'Deployment Successful // Spreadsheet Ingest Completed';
          transStatus.className = 'text-green font-bold';
          btnRun.disabled = false;
        }
      }
      type();

    }, 2000);
  });
}

/* ==========================================================================
   8. SDE PLACEMENT PREPARATION DSA COMPLEXITY BENCHMARK WIDGET
   ========================================================================== */
function initDsaSimulator() {
  const selectProb = document.getElementById('select-dsa-prob');
  const btnRun = document.getElementById('btn-run-dsa');
  const arrayGrid = document.getElementById('dsa-array-grid');
  const loopsCount = document.getElementById('dsa-loops');
  const jumpsCount = document.getElementById('dsa-jumps');
  const barBrute = document.getElementById('bar-brute');
  const barOpt = document.getElementById('bar-opt');
  const timeBrute = document.getElementById('time-brute');
  const timeOpt = document.getElementById('time-opt');
  const conclusionBox = document.getElementById('dsa-conclusion-box');

  if (!btnRun) return;

  // Initialize visual array cells
  const arrayData = [];
  for (let i = 0; i < 40; i++) {
    // Generate some numbers. Let's make sure 20 and 15 are in there at indexes 12 and 37 for Two Sum
    let val = Math.floor(Math.random() * 80) + 2;
    if (i === 12) val = 20;
    if (i === 34) val = 15; // 20 + 15 = 35 target
    arrayData.push(val);
  }

  function renderGrid() {
    arrayGrid.innerHTML = '';
    arrayData.forEach((val, idx) => {
      const cell = document.createElement('div');
      cell.className = 'array-cell';
      cell.id = `dsa-cell-${idx}`;
      cell.textContent = val;
      arrayGrid.appendChild(cell);
    });
  }

  renderGrid();

  btnRun.addEventListener('click', () => {
    btnRun.disabled = true;
    renderGrid();
    
    loopsCount.textContent = '0';
    jumpsCount.textContent = '0';
    barBrute.style.width = '0%';
    barOpt.style.width = '0%';
    timeBrute.textContent = '0.0 ms';
    timeOpt.textContent = '0.0 ms';
    
    const problem = selectProb.value;
    
    if (problem === 'twosum') {
      runTwoSumBenchmark();
    } else {
      runDuplicatesBenchmark();
    }
  });

  function runTwoSumBenchmark() {
    conclusionBox.textContent = 'Stage 1: Launching O(N²) Quadratic Brute Force index scans...';
    let i = 0;
    let j = 1;
    let loops = 0;
    
    // Target is 35 (Index 12: 20, Index 34: 15)
    // Brute force interval
    const bruteTimer = setInterval(() => {
      // Clear previous styles
      document.querySelectorAll('.array-cell').forEach(c => c.className = 'array-cell');
      
      const cellI = document.getElementById(`dsa-cell-${i}`);
      const cellJ = document.getElementById(`dsa-cell-${j}`);
      
      if (cellI) cellI.classList.add('checking');
      if (cellJ) cellJ.classList.add('checking');
      
      loops++;
      loopsCount.textContent = loops;

      if (arrayData[i] + arrayData[j] === 35) {
        clearInterval(bruteTimer);
        if (cellI) cellI.className = 'array-cell found';
        if (cellJ) cellJ.className = 'array-cell found';
        
        timeBrute.textContent = '620.0 ms';
        barBrute.style.width = '95%';
        runOptimalTwoSum();
      } else {
        j++;
        if (j >= 40) {
          i++;
          j = i + 1;
        }
        if (i >= 39) {
          clearInterval(bruteTimer);
          timeBrute.textContent = '820.0 ms';
          barBrute.style.width = '95%';
          runOptimalTwoSum();
        }
      }
    }, 15);

    function runOptimalTwoSum() {
      conclusionBox.textContent = 'Stage 2: Launching O(N) Hash-Map Linear lookup jumps...';
      setTimeout(() => {
        // Clear cells
        document.querySelectorAll('.array-cell').forEach(c => c.className = 'array-cell');
        
        let hashLoops = 0;
        const hashTimer = setInterval(() => {
          document.querySelectorAll('.array-cell').forEach(c => {
            if (c.className.includes('checking')) c.className = 'array-cell';
          });

          const currentIdx = hashLoops;
          const currentCell = document.getElementById(`dsa-cell-${currentIdx}`);
          if (currentCell) currentCell.classList.add('checking');

          // Simulated optimal hash checks
          hashLoops++;
          jumpsCount.textContent = hashLoops;

          if (currentIdx === 34) {
            clearInterval(hashTimer);
            
            // Highlight optimal match indices
            const cell12 = document.getElementById('dsa-cell-12');
            const cell34 = document.getElementById('dsa-cell-34');
            if (cell12) cell12.className = 'array-cell optimal';
            if (cell34) cell34.className = 'array-cell optimal';
            
            timeOpt.textContent = '1.8 ms';
            barOpt.style.width = '4%';
            
            conclusionBox.innerHTML = `<strong>[OPTIMIZATION VERDICT]</strong><br>
              Optimal Hash-Map resolved targets in <strong>O(N) time</strong>. Loops computed: <strong>35</strong> vs Brute loops computed: <strong>${loops}</strong>.<br>
              Saved 94% execution CPU iterations. Product company standard screening: <strong>PASS</strong>.`;
            btnRun.disabled = false;
          }
        }, 30);

      }, 1000);
    }
  }

  function runDuplicatesBenchmark() {
    conclusionBox.textContent = 'Stage 1: Running O(N²) Duplicate element pair comparisons...';
    let i = 0;
    let j = 1;
    let loops = 0;
    
    // Let's force duplicate values at index 8 and 28 (e.g. make both 44)
    arrayData[8] = 44;
    arrayData[28] = 44;
    renderGrid();

    const bruteTimer = setInterval(() => {
      document.querySelectorAll('.array-cell').forEach(c => c.className = 'array-cell');
      
      const cellI = document.getElementById(`dsa-cell-${i}`);
      const cellJ = document.getElementById(`dsa-cell-${j}`);
      
      if (cellI) cellI.classList.add('checking');
      if (cellJ) cellJ.classList.add('checking');
      
      loops++;
      loopsCount.textContent = loops;

      if (arrayData[i] === arrayData[j] && i !== j) {
        clearInterval(bruteTimer);
        if (cellI) cellI.className = 'array-cell found';
        if (cellJ) cellJ.className = 'array-cell found';
        
        timeBrute.textContent = '540.0 ms';
        barBrute.style.width = '95%';
        runOptimalDuplicates();
      } else {
        j++;
        if (j >= 40) {
          i++;
          j = i + 1;
        }
        if (i >= 39) {
          clearInterval(bruteTimer);
          timeBrute.textContent = '780.0 ms';
          barBrute.style.width = '95%';
          runOptimalDuplicates();
        }
      }
    }, 15);

    function runOptimalDuplicates() {
      conclusionBox.textContent = 'Stage 2: Running O(N) Hash-Set element lookup cache checks...';
      setTimeout(() => {
        document.querySelectorAll('.array-cell').forEach(c => c.className = 'array-cell');
        
        let hashLoops = 0;
        const hashTimer = setInterval(() => {
          document.querySelectorAll('.array-cell').forEach(c => {
            if (c.className.includes('checking')) c.className = 'array-cell';
          });

          const currentIdx = hashLoops;
          const currentCell = document.getElementById(`dsa-cell-${currentIdx}`);
          if (currentCell) currentCell.classList.add('checking');

          hashLoops++;
          jumpsCount.textContent = hashLoops;

          if (currentIdx === 28) {
            clearInterval(hashTimer);
            
            const cell8 = document.getElementById('dsa-cell-8');
            const cell28 = document.getElementById('dsa-cell-28');
            if (cell8) cell8.className = 'array-cell optimal';
            if (cell28) cell28.className = 'array-cell optimal';
            
            timeOpt.textContent = '1.2 ms';
            barOpt.style.width = '3%';
            
            conclusionBox.innerHTML = `<strong>[OPTIMIZATION VERDICT]</strong><br>
              Optimal Hash-Set resolved duplicate check in <strong>O(N) linear time</strong>. Set lookups: <strong>29</strong> vs Brute matches: <strong>${loops}</strong>.<br>
              Hashing prevents nested loops, bypassing CPU overhead. Product company standard screening: <strong>PASS</strong>.`;
            btnRun.disabled = false;
          }
        }, 30);

      }, 1000);
    }
  }
}

/* ==========================================================================
   9. COLLAPSIBLE CONTACT BOARD TRIGGER
   ========================================================================== */
function initCollapsibleContact() {
  const btnToggle = document.getElementById('btn-toggle-contact');
  const detailsGrid = document.getElementById('contact-details-grid');
  const arrowIcon = document.getElementById('contact-arrow');
  
  if (!btnToggle || !detailsGrid) return;
  
  let isExpanded = true;

  btnToggle.addEventListener('click', () => {
    isExpanded = !isExpanded;
    detailsGrid.style.display = isExpanded ? 'flex' : 'none';
    arrowIcon.textContent = isExpanded ? '[-]' : '[+]';
  });
}
