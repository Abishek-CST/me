window.addEventListener("load", () => {
  setTimeout(() => document.getElementById("loader").classList.add("hidden"), 700);
});

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => navLinks.classList.toggle("open"));
document.querySelectorAll(".nav-links a").forEach(a => a.addEventListener("click", () => navLinks.classList.remove("open")));

const hearts = document.getElementById("floatingHearts");
function createHeart() {
  const h = document.createElement("span");
  h.className = "float-heart";
  h.textContent = Math.random() > .35 ? "♥" : "♡";
  h.style.left = Math.random() * 100 + "%";
  h.style.fontSize = (12 + Math.random() * 22) + "px";
  h.style.animationDuration = (5 + Math.random() * 6) + "s";
  hearts.appendChild(h);
  setTimeout(() => h.remove(), 12000);
}
setInterval(createHeart, 900);

const letterLines = [
  "My love,",
  "",
  "I wanted to make you something instead of disturb you.",
  "So I made this little place — a collection of words, memories, and feelings that remind me of you.",
  "",
  "I hope whenever you come back here, you remember me:",
  "you can understand how deeply, genuinely special, and incredibly i love you.",
  "",
  "Whatever the future writes for us, I will always be grateful for the moments that brought us here.",
  "",
  "With all my heart,",
  "Me ♥"
];

const letterEl = document.getElementById("letterText");
let line = 0, char = 0;
function typeLetter(){
  if(line >= letterLines.length) return;
  if(char < letterLines[line].length){
    letterEl.textContent += letterLines[line][char++];
    setTimeout(typeLetter, 28);
  } else {
    letterEl.textContent += "\n";
    line++; char = 0;
    setTimeout(typeLetter, 180);
  }
}
const observer = new IntersectionObserver(entries => {
  if(entries[0].isIntersecting){
    observer.disconnect();
    setTimeout(typeLetter, 400);
  }
},{threshold:.25});
observer.observe(document.getElementById("letter"));

document.getElementById("revealBtn").addEventListener("click", e => {
  const secret = document.getElementById("secret");
  secret.classList.toggle("show");
  e.target.textContent = secret.classList.contains("show") ? "You found it ♥" : "There is one more thing... ♥";
});

const dateInput = document.getElementById("specialDate");
const savedDate = localStorage.getItem("specialDate");
if(savedDate) dateInput.value = savedDate;

dateInput.addEventListener("change", () => {
  localStorage.setItem("specialDate", dateInput.value);
  updateCountdown();
});

function updateCountdown(){
  const target = new Date(dateInput.value).getTime();
  if(!dateInput.value || isNaN(target)){
    ["days","hours","minutes","seconds"].forEach(id => document.getElementById(id).textContent="00");
    return;
  }
  let diff = target - Date.now();
  if(diff < 0) diff = 0;
  const d = Math.floor(diff / 86400000);
  const h = Math.floor(diff / 3600000) % 24;
  const m = Math.floor(diff / 60000) % 60;
  const s = Math.floor(diff / 1000) % 60;
  document.getElementById("days").textContent = String(d).padStart(2,"0");
  document.getElementById("hours").textContent = String(h).padStart(2,"0");
  document.getElementById("minutes").textContent = String(m).padStart(2,"0");
  document.getElementById("seconds").textContent = String(s).padStart(2,"0");
}
setInterval(updateCountdown,1000);
updateCountdown();

document.querySelectorAll("img").forEach(img => {
  img.addEventListener("error", () => {
    if(!img.src.includes("placehold.co")) return;
  });
});

const audioElement = document.getElementById('audioPlayer');
const soundToggle = document.getElementById('soundToggle');
let soundUnlocked = false;

function unlockSound() {
  if (!audioElement || soundUnlocked) return;

  audioElement.muted = true;
  audioElement.src = '1.mp3';
  const unlockPromise = audioElement.play();
  if (unlockPromise !== undefined) {
    unlockPromise.then(() => {
      audioElement.pause();
      audioElement.currentTime = 0;
      audioElement.muted = false;
      soundUnlocked = true;
      if (soundToggle) {
        soundToggle.textContent = 'Sound on';
        soundToggle.setAttribute('aria-pressed', 'true');
      }
    }).catch(() => {
      audioElement.muted = false;
    });
  }
}

if (soundToggle) soundToggle.addEventListener('click', unlockSound);

document.querySelectorAll('.timeline-card[data-audio]').forEach(card => {
  card.addEventListener('pointerenter', () => playSound(card.dataset.audio));
  card.addEventListener('pointerleave', stopSound);
  card.addEventListener('click', () => {
    unlockSound();
    playSound(card.dataset.audio);
  });
});

function playSound(audioSrc) {
  if (!audioElement) {
    console.error('Audio element not found');
    return;
  }
  
  try {
    if (!soundUnlocked) unlockSound();
    audioElement.muted = false;
    audioElement.src = audioSrc;
    audioElement.currentTime = 0;
    
    const playPromise = audioElement.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          console.log('Audio playing: ' + audioSrc);
        })
        .catch(error => {
          if (error.name === 'NotAllowedError') {
            console.warn('Autoplay blocked. User interaction required.');
          } else if (error.name === 'NotSupportedError') {
            console.warn('Audio format not supported');
          } else {
            console.warn('Audio playback failed:', error.message);
          }
        });
    }
  } catch (error) {
    console.error('Error setting up audio:', error);
  }
}

function stopSound() {
  if (audioElement) {
    audioElement.pause();
    audioElement.currentTime = 0;
  }
}

function showImage(imageId) {
  const img = document.getElementById(imageId);
  if (img) img.style.display = 'block';
}

function hideImage(imageId) {
  const img = document.getElementById(imageId);
  if (img) img.style.display = 'none';
}