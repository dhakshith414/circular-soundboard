const soundMap = {
  bell: "sounds/bell.mp3",
  clap: "sounds/clap.mp3",
  pop: "sounds/pop.mp3",
  drum: "sounds/drum.mp3",
  laugh: "sounds/laugh.mp3"
};

let currentVolume = 1;
let isMuted = false;

const buttons = document.querySelectorAll(".sound-btn");
const volumeSlider = document.getElementById("volume");
const muteBtn = document.getElementById("muteBtn");

volumeSlider.min = "0";
volumeSlider.max = "1";
volumeSlider.step = "0.01";
volumeSlider.value = "1";

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    const soundName = button.getAttribute("data-sound");
    const filePath = soundMap[soundName];

    if (!filePath) {
      return;
    }

    const audio = new Audio(filePath);

    if (isMuted) {
      audio.volume = 0;
    } else {
      audio.volume = currentVolume;
    }

    audio.currentTime = 0;
    audio.play();
  });
});

volumeSlider.addEventListener("input", function () {
  currentVolume = Number(volumeSlider.value);
});

muteBtn.addEventListener("click", function () {
  if (isMuted) {
    isMuted = false;
    muteBtn.textContent = "Mute";
  } else {
    isMuted = true;
    muteBtn.textContent = "Unmute";
  }
});
