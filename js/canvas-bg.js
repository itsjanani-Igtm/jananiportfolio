/**
 * HIGH-PERFORMANCE PCB GRID CANVAS ENGINE
 * ----------------------------------------------------
 * Generates an interactive background filled with flowing copper traces, 
 * glowing nodes, floating electronics particles, and responsive cyber lines.
 */

class PcbBackground {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.nodes = [];
    this.lines = [];
    this.particles = [];
    this.mouse = { x: null, y: null, radius: 150 };
    
    this.maxLines = 45;
    this.maxParticles = 60;
    this.colors = {
      trace: 'rgba(0, 240, 255, 0.08)',
      traceActive: 'rgba(0, 240, 255, 0.4)',
      node: 'rgba(0, 240, 255, 0.2)',
      nodeActive: '#00f0ff',
      particle: 'rgba(0, 240, 255, 0.6)',
      pulse: '#00f0ff'
    };

    this.init();
    this.animate();
    
    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    window.addEventListener('mouseleave', () => this.onMouseLeave());
  }

  init() {
    this.resize();
    this.generatePcbNetwork();
    this.generateParticles();
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
    this.generatePcbNetwork();
  }

  onMouseMove(e) {
    this.mouse.x = e.clientX;
    this.mouse.y = e.clientY;
  }

  onMouseLeave() {
    this.mouse.x = null;
    this.mouse.y = null;
  }

  generatePcbNetwork() {
    this.nodes = [];
    this.lines = [];
    
    const w = this.canvas.width;
    const h = this.canvas.height;
    
    // Create static electronic nodes aligned to a grid (simulating microchip terminals)
    const columns = Math.ceil(w / 200);
    const rows = Math.ceil(h / 200);
    
    for (let c = 0; c < columns; c++) {
      for (let r = 0; r < rows; r++) {
        // Add random displacement to keep it organic but structured
        const x = c * 200 + Math.random() * 80 - 40;
        const y = r * 200 + Math.random() * 80 - 40;
        this.nodes.push({ x, y, active: false, radius: Math.random() * 2 + 1 });
      }
    }

    // Connect nodes with 45/90 degree traces (classic PCB track routing)
    for (let i = 0; i < this.maxLines; i++) {
      const startNode = this.nodes[Math.floor(Math.random() * this.nodes.length)];
      if (!startNode) continue;
      
      const path = [startNode];
      let currentX = startNode.x;
      let currentY = startNode.y;
      
      const segments = Math.floor(Math.random() * 3) + 2; // 2 to 4 segments per track
      for (let j = 0; j < segments; j++) {
        const direction = Math.random() > 0.5 ? 'horizontal' : 'vertical';
        const length = Math.random() * 120 + 40;
        
        let targetX = currentX;
        let targetY = currentY;
        
        if (direction === 'horizontal') {
          targetX += Math.random() > 0.5 ? length : -length;
        } else {
          // PCB 45-degree angle transition simulation
          const angle = Math.random() > 0.5 ? length : -length;
          targetX += angle;
          targetY += Math.random() > 0.5 ? length : -length;
        }
        
        // Boundaries checks
        if (targetX < 0 || targetX > w || targetY < 0 || targetY > h) break;
        
        path.push({ x: targetX, y: targetY });
        currentX = targetX;
        currentY = targetY;
      }
      
      this.lines.push({
        path,
        progress: Math.random(),
        speed: 0.003 + Math.random() * 0.005,
        width: Math.random() * 1 + 0.5
      });
    }
  }

  generateParticles() {
    this.particles = [];
    for (let i = 0; i < this.maxParticles; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        size: Math.random() * 1.5 + 0.5,
        glow: Math.random() * 5 + 2
      });
    }
  }

  drawPCB() {
    const ctx = this.ctx;
    
    // Draw all lines (traces)
    this.lines.forEach(line => {
      ctx.beginPath();
      ctx.moveTo(line.path[0].x, line.path[0].y);
      
      for (let i = 1; i < line.path.length; i++) {
        ctx.lineTo(line.path[i].x, line.path[i].y);
      }
      
      // Highlight lines near the mouse
      let lineNearMouse = false;
      if (this.mouse.x !== null) {
        for (let i = 0; i < line.path.length; i++) {
          const dx = line.path[i].x - this.mouse.x;
          const dy = line.path[i].y - this.mouse.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          if (distance < this.mouse.radius) {
            lineNearMouse = true;
            break;
          }
        }
      }

      ctx.strokeStyle = lineNearMouse ? this.colors.traceActive : this.colors.trace;
      ctx.lineWidth = line.width;
      ctx.stroke();

      // Animate active voltage pulse along the PCB track
      this.drawPulse(line, lineNearMouse);
    });

    // Draw nodes (via pads / joints)
    this.nodes.forEach(node => {
      let isNearMouse = false;
      if (this.mouse.x !== null) {
        const dx = node.x - this.mouse.x;
        const dy = node.y - this.mouse.y;
        if (Math.sqrt(dx * dx + dy * dy) < this.mouse.radius) {
          isNearMouse = true;
        }
      }

      ctx.beginPath();
      ctx.arc(node.x, node.y, isNearMouse ? node.radius + 1.5 : node.radius, 0, Math.PI * 2);
      ctx.fillStyle = isNearMouse ? this.colors.nodeActive : this.colors.node;
      
      if (isNearMouse) {
        ctx.shadowBlur = 8;
        ctx.shadowColor = this.colors.nodeActive;
      }
      ctx.fill();
      ctx.shadowBlur = 0; // reset shadow
    });
  }

  drawPulse(line, isNearMouse) {
    const ctx = this.ctx;
    const path = line.path;
    
    // Update progress of pulse
    line.progress += line.speed;
    if (line.progress >= 1) {
      line.progress = 0;
    }

    // Get exact coordinates of pulse on path segments
    let totalLength = 0;
    const segmentLengths = [];
    
    for (let i = 0; i < path.length - 1; i++) {
      const dx = path[i+1].x - path[i].x;
      const dy = path[i+1].y - path[i].y;
      const len = Math.sqrt(dx * dx + dy * dy);
      segmentLengths.push(len);
      totalLength += len;
    }

    const targetDist = line.progress * totalLength;
    let accumulatedDist = 0;
    let pulseX = path[0].x;
    let pulseY = path[0].y;

    for (let i = 0; i < segmentLengths.length; i++) {
      if (accumulatedDist + segmentLengths[i] >= targetDist) {
        const remaining = targetDist - accumulatedDist;
        const ratio = remaining / segmentLengths[i];
        
        pulseX = path[i].x + (path[i+1].x - path[i].x) * ratio;
        pulseY = path[i].y + (path[i+1].y - path[i].y) * ratio;
        break;
      }
      accumulatedDist += segmentLengths[i];
    }

    // Draw the pulse (glowing laser dot)
    ctx.beginPath();
    ctx.arc(pulseX, pulseY, isNearMouse ? 2.5 : 1.5, 0, Math.PI * 2);
    ctx.fillStyle = isNearMouse ? '#ffffff' : this.colors.pulse;
    ctx.shadowBlur = isNearMouse ? 12 : 6;
    ctx.shadowColor = this.colors.pulse;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  drawParticles() {
    const ctx = this.ctx;
    const w = this.canvas.width;
    const h = this.canvas.height;

    this.particles.forEach(p => {
      // Move floating electrons
      p.x += p.vx;
      p.y += p.vy;

      // Wrap around bounds
      if (p.x < 0) p.x = w;
      if (p.x > w) p.x = 0;
      if (p.y < 0) p.y = h;
      if (p.y > h) p.y = 0;

      // Mouse interactive push/pull effect
      if (this.mouse.x !== null) {
        const dx = p.x - this.mouse.x;
        const dy = p.y - this.mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          // Softly push away
          p.x += (dx / dist) * force * 1.5;
          p.y += (dy / dist) * force * 1.5;
        }
      }

      // Draw particle
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fillStyle = this.colors.particle;
      ctx.shadowBlur = p.glow;
      ctx.shadowColor = '#00f0ff';
      ctx.fill();
      ctx.shadowBlur = 0;
    });
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    // Semi-translucent overlay background to make circuits look premium
    this.ctx.fillStyle = 'rgba(3, 7, 18, 0.05)';
    this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.drawPCB();
    this.drawParticles();
    
    requestAnimationFrame(() => this.animate());
  }
}

// Initialise on load
document.addEventListener('DOMContentLoaded', () => {
  new PcbBackground('pcb-canvas');
});
