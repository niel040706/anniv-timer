const daysEl = document.getElementById('days');
const timeEl = document.getElementById('time');
const heartField = document.getElementById('heart-field');

function nextMarch16(){
  const now = new Date();
  let year = now.getFullYear();
  let target = new Date(year, 2, 16, 0, 0, 0, 0); // March is month 2
  if (target <= now) target = new Date(year + 1, 2, 16, 0, 0, 0, 0);
  return target;
}

function updateCountdown(){
  const target = nextMarch16();
  const now = new Date();
  let diff = target - now;
  if (diff < 0) diff = 0;
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  daysEl.textContent = days + (days === 1 ? ' day' : ' days');
  timeEl.textContent = [hours, minutes, seconds].map(n => String(n).padStart(2, '0')).join(':');
}

setInterval(updateCountdown, 1000);
updateCountdown();

// Create falling heart emojis
function makeHearts(count = 30){
  for(let i=0;i<count;i++){
    const span = document.createElement('span');
    span.className = 'heart';
    span.textContent = '💖';
    const left = Math.random() * 100;
    const size = 12 + Math.random() * 36; // px
    const duration = 10 + Math.random() * 25; // seconds
    const delay = -Math.random() * duration; // start at different positions
    span.style.left = left + '%';
    span.style.fontSize = size + 'px';
    span.style.opacity = (0.4 + Math.random() * 0.8).toFixed(2);
    span.style.animation = `fall ${duration}s linear infinite`;
    span.style.animationDelay = delay + 's';
    span.style.transformOrigin = 'center';
    heartField.appendChild(span);
  }
}

makeHearts(36);
