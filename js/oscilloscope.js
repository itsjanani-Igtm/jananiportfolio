/**
 * DIGITAL OSCILLOSCOPE WAVEFORM ENGINE
 * ----------------------------------------------------
 * Embeds a real-time responsive signal wave generator with interactive 
 * telemetry controls: wave selection, frequency, amplitude, and sweeps.
 */

class DigitalOscilloscope {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    // Wave parameters (default states)
    this.type = 'sine'; // sine, square, sawtooth, triangle
    this.amplitude = 40; // Peak signal strength
    this.frequency = 0.02; // Signal cycles frequency
    this.speed = 0.08; // Wave drift velocity
    this.offset = 0; // phase sweep offset

    this.gridColor = 'rgba(0, 240, 255, 0.06)';
    this.waveColor = '#00f0ff';
    
    this.init();
    this.animate();
    
    window.addEventListener('resize', () => this.resize());
    this.bindControls();
  }

  init() {
    this.resize();
  }

  resize() {
    const parent = this.canvas.parentElement;
    this.canvas.width = parent.clientWidth;
    this.canvas.height = parent.clientHeight || 280;
  }

  bindControls() {
    // Connect selector buttons
    const selectors = document.querySelectorAll('.osc-btn');
    selectors.forEach(btn => {
      btn.addEventListener('click', (e) => {
        selectors.forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        this.type = e.currentTarget.dataset.wave;
      });
    });

    // Connect slider inputs
    const ampSlider = document.getElementById('osc-amp');
    if (ampSlider) {
      ampSlider.addEventListener('input', (e) => {
        this.amplitude = parseFloat(e.target.value);
        document.getElementById('val-amp').textContent = this.amplitude + 'V';
      });
    }

    const freqSlider = document.getElementById('osc-freq');
    if (freqSlider) {
      freqSlider.addEventListener('input', (e) => {
        this.frequency = parseFloat(e.target.value);
        document.getElementById('val-freq').textContent = (this.frequency * 1000).toFixed(0) + ' Hz';
      });
    }

    const speedSlider = document.getElementById('osc-speed');
    if (speedSlider) {
      speedSlider.addEventListener('input', (e) => {
        this.speed = parseFloat(e.target.value);
        document.getElementById('val-speed').textContent = (this.speed * 100).toFixed(0) + ' ms';
      });
    }
  }

  drawGrid() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    ctx.strokeStyle = this.gridColor;
    ctx.lineWidth = 0.8;
    
    // Draw vertical grids
    const gridSpacingX = w / 12;
    for (let x = 0; x < w; x += gridSpacingX) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    
    // Draw horizontal grids
    const gridSpacingY = h / 8;
    for (let y = 0; y < h; y += gridSpacingY) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Draw central grid cross-hair calibration ticks
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.2)';
    ctx.lineWidth = 1.2;
    
    // X center axis
    ctx.beginPath();
    ctx.moveTo(0, h / 2);
    ctx.lineTo(w, h / 2);
    ctx.stroke();

    // Y center axis
    ctx.beginPath();
    ctx.moveTo(w / 2, 0);
    ctx.lineTo(w / 2, h);
    ctx.stroke();

    // Draw calibration tick ticks
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.4)';
    const midX = w / 2;
    const midY = h / 2;
    
    // Central ticks horizontal
    for (let x = 0; x < w; x += 15) {
      ctx.beginPath();
      ctx.moveTo(x, midY - 3);
      ctx.lineTo(x, midY + 3);
      ctx.stroke();
    }
    // Central ticks vertical
    for (let y = 0; y < h; y += 15) {
      ctx.beginPath();
      ctx.moveTo(midX - 3, y);
      ctx.lineTo(midX + 3, y);
      ctx.stroke();
    }
  }

  getWaveY(x, time) {
    const centerY = this.canvas.height / 2;
    const angle = x * this.frequency + time;
    
    switch (this.type) {
      case 'sine':
        return centerY + Math.sin(angle) * this.amplitude;
        
      case 'square':
        return centerY + (Math.sin(angle) >= 0 ? 1 : -1) * this.amplitude;
        
      case 'sawtooth':
        // Periodic linear ramp
        return centerY + (((angle % (Math.PI * 2)) / (Math.PI * 2)) * 2 - 1) * this.amplitude;
        
      case 'triangle':
        // Periodic folding triangular ramp
        const val = (angle % (Math.PI * 2)) / (Math.PI * 2); // 0 to 1
        const triangleFactor = val < 0.5 ? 4 * val - 1 : 3 - 4 * val;
        return centerY + triangleFactor * this.amplitude;
        
      default:
        return centerY;
    }
  }

  drawWave() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    
    this.offset += this.speed;

    // Draw secondary signal shadow for analog CRT cathode ray tube glow
    ctx.beginPath();
    ctx.moveTo(0, this.getWaveY(0, this.offset));
    
    for (let x = 1; x < w; x += 2) {
      ctx.lineTo(x, this.getWaveY(x, this.offset));
    }
    
    ctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
    ctx.lineWidth = 6;
    ctx.stroke();

    // Draw main sharp neon beam
    ctx.beginPath();
    ctx.moveTo(0, this.getWaveY(0, this.offset));
    
    for (let x = 1; x < w; x += 1) {
      ctx.lineTo(x, this.getWaveY(x, this.offset));
    }
    
    ctx.strokeStyle = this.waveColor;
    ctx.lineWidth = 2.5;
    ctx.shadowBlur = 10;
    ctx.shadowColor = this.waveColor;
    ctx.stroke();
    ctx.shadowBlur = 0; // reset
  }

  drawStats() {
    const ctx = this.ctx;
    ctx.font = '10px "Orbitron", monospace';
    ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
    
    // Tech statistics overlays
    ctx.fillText('REF: INT. CLOCK', 12, 22);
    ctx.fillText('DC GROUNDED', 12, 37);
    ctx.fillText(`SWEEP: AUTO [${(this.speed * 100).toFixed(0)}ms]`, this.canvas.width - 150, 22);
    ctx.fillText(`TRIG: CH1 [RISING]`, this.canvas.width - 150, 37);
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Deep radar oscilloscope grid backing
    this.ctx.fillStyle = 'rgba(11, 19, 41, 0.3)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.drawGrid();
    this.drawWave();
    this.drawStats();
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialise on load
document.addEventListener('DOMContentLoaded', () => {
  new DigitalOscilloscope('oscilloscope-canvas');
});
