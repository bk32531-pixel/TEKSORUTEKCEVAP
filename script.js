let audioContext;
let audioBuffer;
let isPlaying = false;
let sourceNode;

// Load music file
async function loadMusic() {
  try {
    const response = await fetch('https://cdn.jsdelivr.net/gh/bk32531-pixel/site@f6fecd5df7977fd1c845e7a3b3ddc25542eac206/Ate-Diger-Yarim-69.mp3');
    const arrayBuffer = await response.arrayBuffer();

    if (!audioContext) {
      audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }

    audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
  } catch (error) {
    console.error('Müzik yüklenemedi:', error);
  }
}

// Play music
function playMusic() {
  if (!audioContext || !audioBuffer) return;

  if (sourceNode) {
    sourceNode.stop();
  }

  sourceNode = audioContext.createBufferSource();
  sourceNode.buffer = audioBuffer;
  sourceNode.loop = true;
  sourceNode.connect(audioContext.destination);
  sourceNode.start(0);
  isPlaying = true;
  updateMusicButton();
}

// Stop music
function stopMusic() {
  if (sourceNode) {
    sourceNode.stop();
    sourceNode = null;
    isPlaying = false;
    updateMusicButton();
  }
}

// Update music button icon
function updateMusicButton() {
  const btn = document.getElementById('music-toggle');
  btn.textContent = isPlaying ? '🔊' : '🔇';
}

// Music control button event
document.getElementById('music-toggle').addEventListener('click', () => {
  if (isPlaying) {
    stopMusic();
  } else {
    playMusic();
  }
});

// Start music on first user interaction
document.addEventListener('click', () => {
  if (!isPlaying && audioBuffer) {
    playMusic();
  }
}, { once: true });

// Load music on script start
loadMusic();

// Yes and No button actions
document.getElementById('yes').addEventListener('click', () => {
  alert('Sevgi dolu bir gülümseme! 💕');
});

document.getElementById('no').addEventListener('click', () => {
  alert('Belki bir gün değişirsin! 💫');
});
