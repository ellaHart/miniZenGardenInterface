const canvas = document.getElementById('zenGarden');
const ctx = canvas.getContext('2d');

canvas.width = 600;
canvas.height = 600;

let particles = [];
let isDrawing = false;
let lastX = 0;
let lastY = 0;


function initSand() {
  particles = [];
  for (let i = 0; i < 15000; i++) {
    particles.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      size: Math.random() * 2 + 1,
      color: `rgb(${225 + Math.random() * 15}, ${215 + Math.random() * 15}, ${190 + Math.random() * 15})`
    });
  }
}


function drawRocks() {
  const rocks = [
    { x: canvas.width * 0.2, y: canvas.height * 0.7, size: 50 },
    { x: canvas.width * 0.8, y: canvas.height * 0.3, size: 45 },
    { x: canvas.width * 0.3, y: canvas.height * 0.4, size: 55 },
    { x: canvas.width * 0.6, y: canvas.height * 0.6, size: 40 },
    { x: canvas.width * 0.4, y: canvas.height * 0.2, size: 48 }
  ];

  rocks.forEach(rock => {
    ctx.beginPath();
    ctx.ellipse(rock.x, rock.y, rock.size, rock.size * 0.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#787878';
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(
      rock.x - rock.size * 0.2,
      rock.y - rock.size * 0.2,
      rock.size * 0.3,
      rock.size * 0.2,
      Math.PI * 0.25,
      0, Math.PI * 2
    );
    ctx.fillStyle = '#9a9a9a';
    ctx.fill();
  });
}


function draw() {
  //ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Draw particles
  particles.forEach(p => {
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
    ctx.fillStyle = p.color;
    ctx.fill();
  });

  drawRocks();
}


canvas.addEventListener('mousedown', (e) => {
  const rect = canvas.getBoundingClientRect();
  isDrawing = true;
  lastX = e.clientX - rect.left;
  lastY = e.clientY - rect.top;
});

const scrapeSound = document.getElementById('scrapeSound');

canvas.addEventListener('mousemove', (e) => {
  if (!isDrawing) return;
  
  if (scrapeSound.paused) {
    scrapeSound.play();
  }

  const rect = canvas.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  const spacing = 15;
  const radius = 40;
  const lineWidth = 2;
  const angle = Math.atan2(y - lastY, x - lastX);

  ctx.strokeStyle = '#d4c5a8';
  ctx.lineWidth = lineWidth;

  for (let i = -radius; i <= radius; i += spacing) {
    const perpX = Math.cos(angle + Math.PI / 2) * i;
    const perpY = Math.sin(angle + Math.PI / 2) * i;

    ctx.beginPath();
    ctx.moveTo(lastX + perpX, lastY + perpY);
    ctx.lineTo(x + perpX, y + perpY);
    ctx.stroke();

    
    particles.forEach(particle => {
      const dx = particle.x - (x + perpX);
      const dy = particle.y - (y + perpY);
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 10) {
        const pushAngle = Math.atan2(dy, dx);
        particle.x = Math.max(0, Math.min(canvas.width, particle.x + Math.cos(pushAngle) * (10 - distance)));
        particle.y = Math.max(0, Math.min(canvas.height, particle.y + Math.sin(pushAngle) * (10 - distance)));
      }
    });
  }

  [lastX, lastY] = [x, y];
  draw();
});

canvas.addEventListener('mouseup', () => {
  isDrawing = false;
  scrapeSound.pause();
  scrapeSound.currentTime = 0;
});
canvas.addEventListener('mouseleave', () => {
  isDrawing = false;
  scrapeSound.pause();
  scrapeSound.currentTime = 0;
});


function shakeSand() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  initSand();
  draw();
}


document.addEventListener('DOMContentLoaded', () => {
  const shakeButton = document.getElementById('shake');
  if (shakeButton) {
    shakeButton.addEventListener('click', shakeSand);
  }
  initSand();
  draw();
});