const form = document.querySelector("#daily-checkin");
const reply = document.querySelector("#reply");
const replyTitle = document.querySelector("#reply-title");
const replyMessage = document.querySelector("#reply-message");
const againButton = document.querySelector("#again");
const music = document.querySelector("#background-music");
const musicToggle = document.querySelector("#music-toggle");
const musicLabel = document.querySelector("#music-label");

const moodMessages = {
  senang: "Senang dengarnya! Semoga hal-hal baik terus datang ke kamu.",
  biasa: "Hari yang biasa pun tetap berarti. Semoga besok ada kejutan manis buatmu.",
  lelah: "Jangan lupa istirahat, ya. Kamu sudah berusaha sebaik mungkin hari ini.",
  sedih: "Peluk jauh untukmu. Semoga pelan-pelan harimu terasa lebih ringan."
};

async function playMusic() {
  try {
    await music.play();
    musicToggle.setAttribute("aria-pressed", "true");
    musicLabel.textContent = "Jeda musik";
  } catch (error) {
    musicToggle.setAttribute("aria-pressed", "false");
    if (error.name === "NotAllowedError") {
      musicLabel.textContent = "Ketuk untuk putar";
    } else {
      console.error("Musik tidak dapat diputar:", error);
      musicLabel.textContent = "Musik tak tersedia";
    }
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements.name.value.trim();
  const mood = form.elements.mood.value;
  const day = form.elements.day.value.trim();

  form.elements.name.setCustomValidity(name ? "" : "Tulis namamu dulu, ya.");
  form.elements.day.setCustomValidity(day ? "" : "Ceritakan sedikit tentang harimu.");

  if (!form.reportValidity()) {
    return;
  }

  if (!mood) {
    form.reportValidity();
    return;
  }

  replyTitle.textContent = `Makasih sudah cerita, ${name} ♡`;
  replyMessage.textContent = `${moodMessages[mood]} Aku senang bisa tahu sedikit tentang harimu: “${day}”`;
  form.hidden = true;
  reply.hidden = false;
  reply.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

againButton.addEventListener("click", () => {
  form.reset();
  reply.hidden = true;
  form.hidden = false;
  form.elements.name.focus();
});

musicToggle.addEventListener("click", async () => {
  if (music.paused) {
    await playMusic();
    return;
  }

  music.pause();
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Putar musik";
});

music.addEventListener("ended", () => {
  musicToggle.setAttribute("aria-pressed", "false");
  musicLabel.textContent = "Putar musik";
});

playMusic();