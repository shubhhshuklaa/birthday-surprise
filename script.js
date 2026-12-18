const giftBox = document.querySelector("#gift-box");
const openSurpriseButton = document.querySelector("#open-surprise");
const wishButton = document.querySelector("#wish-button");
const blowButton = document.querySelector("#blow-button");
const wishFeedback = document.querySelector("#wish-feedback");
const candles = document.querySelector("#cake-candles");
const mysteryButton = document.querySelector("#mystery-button");
const surpriseDialog = document.querySelector("#surprise-dialog");
const dialogMessage = document.querySelector("#dialog-message");
const confettiLayer = document.querySelector("#confetti-layer");
const photoGalleryGrid = document.querySelector("#gallery-grid");
const photoWallGrid = document.querySelector("#photo-wall-grid");
const photoUploadInput = document.querySelector("#photo-upload");
const clearUploadsButton = document.querySelector("#clear-uploads");
const uploadStatus = document.querySelector("#upload-status");
const photoLightbox = document.querySelector("#photo-lightbox");
const lightboxImage = document.querySelector("#lightbox-image");
const lightboxCaption = document.querySelector("#lightbox-caption");
const lightboxCounter = document.querySelector("#lightbox-counter");
const cinematicOpening = document.querySelector("#cinematic-opening");
const cinemaEnvelope = document.querySelector("#cinema-envelope");
const openingButton = document.querySelector("#opening-button");
const openingTyped = document.querySelector("#opening-typed");
const openingStars = document.querySelector("#opening-stars");
const openingMemories = document.querySelector("#opening-memories");
const birthdayAudio = document.querySelector("#birthday-audio");
const musicPlayer = document.querySelector("#music-player");
const musicToggle = document.querySelector("#music-toggle");
const musicVolume = document.querySelector("#music-volume");
const musicStatus = document.querySelector("#music-status");
const secretSurprise = document.querySelector("#secret-surprise");
const secretWarning = document.querySelector("#secret-warning");
const secretCountdown = document.querySelector("#secret-countdown");
const secretReveal = document.querySelector("#secret-reveal");
const secretClose = document.querySelector("#secret-close");
const secretReplay = document.querySelector("#secret-replay");

const birthdayPhotos = [
  { image: "assets/images/photo1.jpg", caption: "Madam ki smile toh dekho 😂" },
  { image: "assets/images/photo2.jpg", caption: "A little black-and-white drama 🖤" },
  { image: "assets/images/photo3.jpg", caption: "Nature, sunshine, and a tiny love note 🌿" },
  { image: "assets/images/photo4.jpg", caption: "Making the cafe jealous ☕" },
  { image: "assets/images/photo5.jpg", caption: "Soft smile, main-character energy ✨" },
  { image: "assets/images/photo6.jpg", caption: "Park stroll? Make it a photoshoot 🌳" },
  { image: "assets/images/photo7.jpg", caption: "Caught a little daydream 🌱" },
  { image: "assets/images/photo8.jpg", caption: "A quiet moment, full of charm 💜" },
  { image: "assets/images/photo9.jpg", caption: "The softest close-up 🖤" },
  { image: "assets/images/photo10.jpg", caption: "Caught in a focused moment 💜" },
  { image: "assets/images/photo11.jpg", caption: "Desi glam mode, activated ✨" },
  { image: "assets/images/photo12.jpg", caption: "Blue skies in human form ☀️💙" },
  { image: "assets/images/photo13.jpg", caption: "Smile so bright, brightness slider gave up ☀️" },
  { image: "assets/images/photo14.jpg", caption: "Sunglasses on, main character on 😎" },
  { image: "assets/images/photo15.jpg", caption: "A little blue, a lot of cute 💙" },
  { image: "assets/images/photo16.jpg", caption: "Ethnic fit, instant magic 🌸" },
  { image: "assets/images/photo17.jpg", caption: "Pink suit, top-tier attitude 💗" },
  { image: "assets/images/photo18.jpg", caption: "One postcard-worthy moment 🌳" },
  { image: "assets/images/photo19.jpg", caption: "Serving looks without trying 💅" },
  { image: "assets/images/photo20.jpg", caption: "Fairy lights make everything magical ✨" },
  { image: "assets/images/photo21.jpg", caption: "Pink fit, main-character glow 💖" }
];

const friendshipMessages = [
  "Breaking news: local menace gets one (1) day off from being roasted. Terms and conditions apply.",
  "You are a limited-edition human: 40% sunshine, 60% unprovoked gaaliyan.",
  "Your talent for turning a normal conversation into absolute bakwaas is honestly unmatched.",
  "Official reminder: you are very loved. Do not let this information make you more dramatic.",
  "May your cake be huge, your problems be tiny, and your phone battery never betray you.",
  "You're actually a good human. 😂",
  "Don't let anyone steal your smile.",
  "Stop overthinking, idiot.",
  "Stay the same crazy person.",
  "Your smile deserves unlimited protection.",
  "Never change your weird personality.",
  "You are strong, even on the days you forget to believe it.",
  "Life gets less boring because you exist.",
  "If anyone says you are too much, tell them you come in the correct amount.",
  "You deserve soft days and people who understand your silence."
];

const confettiColors = ["#54182b", "#b4182d", "#fdaa81", "#fff1e4", "#e9c9b8", "#8f2335"];
let wishMade = false;
let lastMessageIndex = -1;
let uploadedPhotos = [];
let lightboxPhotos = [];
let lightboxIndex = 0;

const fallbackPhoto = `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 800"><defs><linearGradient id="g" x1="0" x2="1" y1="0" y2="1"><stop stop-color="#37415c"/><stop offset="1" stop-color="#b4182d"/></linearGradient></defs><rect width="640" height="800" fill="url(#g)"/><circle cx="320" cy="320" r="115" fill="#fdaa81" opacity=".8"/><path d="M92 700c30-145 128-218 228-218s198 73 228 218" fill="#fff1e4" opacity=".8"/><text x="320" y="770" fill="#fff1e4" font-family="sans-serif" font-size="24" text-anchor="middle">a little memory ♡</text></svg>'
)}`;

function createOpeningStars() {
  for (let index = 0; index < 55; index += 1) {
    const star = document.createElement("span");
    star.className = "opening-star";
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.opacity = `${0.25 + Math.random() * 0.75}`;
    star.style.setProperty("--twinkle", `${1.2 + Math.random() * 2.8}s`);
    star.style.animationDelay = `${Math.random() * 2}s`;
    openingStars.append(star);
  }
}

function createOpeningMemories() {
  const photoSelection = birthdayPhotos.slice();
  const positions = Array.from({ length: 5 }, (_, row) =>
    Array.from({ length: 7 }, (_, column) => ({ row, column }))
  ).flat();

  for (let index = 0; index < 14; index += 1) {
    const photoIndex = Math.floor(Math.random() * birthdayPhotos.length);
    photoSelection.push(birthdayPhotos[photoIndex]);
  }

  for (let index = photoSelection.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [photoSelection[index], photoSelection[swapIndex]] = [photoSelection[swapIndex], photoSelection[index]];
  }

  photoSelection.forEach((photo, index) => {
    const position = positions[index];
    const bubble = document.createElement("span");
    const image = new Image();

    bubble.className = "opening-photo-bubble";
    bubble.style.left = `${8 + position.column * 14}%`;
    bubble.style.top = `${9 + position.row * 20.5}%`;
    bubble.style.animationDelay = `${Math.random() * -5}s`;
    bubble.style.setProperty("--bubble-rise", `${7 + Math.random() * 8}px`);
    bubble.style.setProperty("--bubble-tilt", `${Math.round(Math.random() * 8 - 4)}deg`);

    image.src = photo.image;
    image.alt = "";
    image.loading = "eager";
    image.decoding = "async";
    bubble.append(image);
    openingMemories.append(bubble);
  });
}

function typeOpeningGreeting() {
  const message = "A little cinema, a lot of chaos, and one special human.";
  let index = 0;
  openingTyped.textContent = "";
  const typeInterval = window.setInterval(() => {
    openingTyped.textContent += message[index] || "";
    index += 1;
    if (index >= message.length) window.clearInterval(typeInterval);
  }, 38);
}

function fadeAudio(toVolume, duration = 900) {
  const startVolume = birthdayAudio.volume;
  const startedAt = performance.now();
  function update(now) {
    const progress = Math.min(1, (now - startedAt) / duration);
    birthdayAudio.volume = startVolume + (toVolume - startVolume) * progress;
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

async function setMusicPlaying(shouldPlay) {
  if (shouldPlay) {
    try {
      birthdayAudio.volume = Number(musicVolume.value);
      await birthdayAudio.play();
      musicToggle.setAttribute("aria-pressed", "true");
      musicToggle.setAttribute("aria-label", "Pause background music");
      musicStatus.textContent = "Playing";
      sessionStorage.setItem("birthday-music-preference", "playing");
      return;
    } catch (error) {
      musicStatus.textContent = "Tap play to start";
      return;
    }
  }
  fadeAudio(0, 500);
  window.setTimeout(() => birthdayAudio.pause(), 520);
  musicToggle.setAttribute("aria-pressed", "false");
  musicToggle.setAttribute("aria-label", "Play background music");
  musicStatus.textContent = "Paused";
  sessionStorage.setItem("birthday-music-preference", "paused");
}

function enterWebsite() {
  cinemaEnvelope.classList.add("is-open");
  openingButton.disabled = true;
  setMusicPlaying(true);
  window.setTimeout(() => {
    cinematicOpening.classList.add("is-leaving");
    launchConfetti(75);
  }, 650);
}

function openGift() {
  if (!giftBox.classList.contains("is-open")) {
    giftBox.classList.add("is-open");
    launchConfetti(65);
  }
  document.querySelector("#birthday").scrollIntoView({ behavior: "smooth" });
}

function launchConfetti(amount = 90) {
  const fragment = document.createDocumentFragment();
  for (let index = 0; index < amount; index += 1) {
    const piece = document.createElement("span");
    const isStar = index % 9 === 0;
    piece.className = `confetti-piece${index % 4 === 0 ? " circle" : ""}${isStar ? " star" : ""}`;
    if (isStar) piece.textContent = "✦";
    piece.style.left = `${Math.random() * 100}%`;
    piece.style.backgroundColor = confettiColors[index % confettiColors.length];
    piece.style.setProperty("--fall-time", `${2 + Math.random() * 2.2}s`);
    piece.style.setProperty("--drift", `${Math.round(Math.random() * 200 - 100)}px`);
    piece.style.setProperty("--spin", `${Math.round(Math.random() * 900 - 450)}deg`);
    piece.style.animationDelay = `${Math.random() * 0.65}s`;
    fragment.append(piece);
  }
  confettiLayer.append(fragment);
  window.setTimeout(() => confettiLayer.replaceChildren(), 5200);
}

function makeWish() {
  if (wishMade) {
    wishFeedback.textContent = "You already made a wish! The universe is processing it. ✨";
    return;
  }
  wishMade = true;
  wishFeedback.textContent = "May every honest wish find its way to you. ✨";
  wishButton.innerHTML = 'Your Wish Is Safe <span aria-hidden="true">💫</span>';
  wishButton.setAttribute("aria-label", "Birthday wish made");
  launchConfetti(110);
}

function blowCandles() {
  if (candles.classList.contains("is-out")) {
    wishFeedback.textContent = "The candles are already out. Your celebration is complete. 💨";
    return;
  }
  candles.classList.add("is-out");
  wishFeedback.textContent = "The candles are out — Happy Birthday! ✨";
  blowButton.innerHTML = 'Candles Blown <span aria-hidden="true">✨</span>';
  blowButton.setAttribute("aria-label", "Birthday candles blown");
  launchConfetti(180);
  document.querySelector("#wish-button").classList.add("is-celebrating");
  window.setTimeout(() => document.querySelector("#wish-button").classList.remove("is-celebrating"), 900);
}

function showRandomMessage() {
  let nextIndex = Math.floor(Math.random() * friendshipMessages.length);
  if (friendshipMessages.length > 1 && nextIndex === lastMessageIndex) {
    nextIndex = (nextIndex + 1) % friendshipMessages.length;
  }
  lastMessageIndex = nextIndex;
  dialogMessage.textContent = friendshipMessages[nextIndex];
}

function openMysterySurprise() {
  showRandomMessage();
  surpriseDialog.showModal();
  launchConfetti(75);
}

function createFriendshipHearts() {
  const targets = [
    ["#welcome", "12%", "18%"],
    ["#birthday", "88%", "17%"],
    ["#friendship", "8%", "69%"],
    ["#gallery", "91%", "22%"],
    ["#photo-wall", "5%", "71%"],
    ["#message", "93%", "13%"],
    ["#finale", "10%", "35%"]
  ];
  targets.forEach(([selector, left, top], index) => {
    const target = document.querySelector(selector);
    if (!target) return;
    const heart = document.createElement("button");
    heart.type = "button";
    heart.className = "friendship-heart";
    heart.textContent = index % 2 === 0 ? "♡" : "✦";
    heart.style.left = left;
    heart.style.top = top;
    heart.setAttribute("aria-label", "Reveal a hidden friendship message");
    heart.addEventListener("click", () => {
      heart.classList.add("is-found");
      showRandomMessage();
      surpriseDialog.showModal();
      launchConfetti(35);
    });
    target.append(heart);
  });
}

function startSecretSurprise() {
  secretSurprise.hidden = false;
  secretReveal.hidden = true;
  secretCountdown.textContent = "";
  secretWarning.hidden = false;
  secretSurprise.classList.add("is-active");
  launchConfetti(90);

  let count = 3;
  secretWarning.textContent = "WARNING: emotional damage and excessive happiness detected.";
  secretCountdown.textContent = String(count);
  const timer = window.setInterval(() => {
    count -= 1;
    if (count > 0) {
      secretCountdown.textContent = String(count);
      return;
    }
    window.clearInterval(timer);
    secretCountdown.textContent = "";
    secretSurprise.classList.add("is-dark");
    secretWarning.hidden = true;
    window.setTimeout(() => {
      secretReveal.hidden = false;
      secretSurprise.classList.remove("is-dimmed");
      launchConfetti(260);
      document.querySelector("#finale").scrollIntoView({ behavior: "smooth" });
    }, 650);
  }, 850);
}

function updateCountdown() {
  const now = new Date();
  let birthday = new Date(now.getFullYear(), 11, 22, 0, 0, 0);
  if (now > birthday && now.toDateString() !== birthday.toDateString()) {
    birthday = new Date(now.getFullYear() + 1, 11, 22, 0, 0, 0);
  }

  const remaining = Math.max(0, birthday.getTime() - now.getTime());
  const days = Math.floor(remaining / 86_400_000);
  const hours = Math.floor((remaining % 86_400_000) / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1_000);
  document.querySelector("#count-days").textContent = String(days).padStart(2, "0");
  document.querySelector("#count-hours").textContent = String(hours).padStart(2, "0");
  document.querySelector("#count-minutes").textContent = String(minutes).padStart(2, "0");
  document.querySelector("#count-seconds").textContent = String(seconds).padStart(2, "0");
  document.querySelector("#countdown-caption").textContent = days === 0
    ? "It's your day! Time for your annual main-character moment."
    : "Counting down to your annual main-character moment.";
}

function setPhotoSource(image, source) {
  image.dataset.requestedSource = source;
  image.dataset.fallbackApplied = "false";
  image.onerror = () => {
    if (image.dataset.requestedSource !== source || image.dataset.fallbackApplied === "true") return;
    image.dataset.fallbackApplied = "true";
    image.onerror = null;
    image.src = fallbackPhoto;
  };
  image.src = source;
}

function createPhotoCard(photo, index, photos, isWall = false) {
  const card = document.createElement("button");
  card.className = `photo-card${isWall ? " photo-wall-card" : ""}${photo.isUpload ? " is-upload" : ""}`;
  card.type = "button";
  card.setAttribute("aria-label", `Open photo ${index + 1}: ${photo.caption}`);

  const image = new Image();
  image.className = "photo-card-image";
  image.alt = photo.caption;
  image.loading = "lazy";
  image.decoding = "async";
  setPhotoSource(image, photo.image);

  const caption = document.createElement("span");
  caption.className = "photo-card-caption";
  caption.textContent = photo.caption;
  card.append(image, caption);
  card.addEventListener("click", () => openPhotoLightbox(photos, index));
  return card;
}

function renderPhotoCollections() {
  const galleryPhotos = birthdayPhotos.concat(uploadedPhotos);
  photoGalleryGrid.replaceChildren();
  galleryPhotos.forEach((photo, index) => {
    photoGalleryGrid.append(createPhotoCard(photo, index, galleryPhotos));
  });

  photoWallGrid.replaceChildren();
  birthdayPhotos.forEach((photo, index) => {
    photoWallGrid.append(createPhotoCard(photo, index, birthdayPhotos, true));
  });
}

function updateLightboxPhoto() {
  const photo = lightboxPhotos[lightboxIndex];
  if (!photo) return;
  setPhotoSource(lightboxImage, photo.image);
  lightboxImage.alt = photo.caption;
  lightboxCaption.textContent = photo.caption;
  lightboxCounter.textContent = `${lightboxIndex + 1} / ${lightboxPhotos.length}`;
}

function openPhotoLightbox(photos, index) {
  lightboxPhotos = photos;
  lightboxIndex = index;
  updateLightboxPhoto();
  photoLightbox.showModal();
}

function moveLightbox(direction) {
  if (lightboxPhotos.length < 2) return;
  lightboxIndex = (lightboxIndex + direction + lightboxPhotos.length) % lightboxPhotos.length;
  updateLightboxPhoto();
}

photoUploadInput.addEventListener("change", () => {
  const selectedFiles = Array.from(photoUploadInput.files || []);
  const imageFiles = selectedFiles.filter((file) => file.type.startsWith("image/"));
  const rejectedCount = selectedFiles.length - imageFiles.length;

  imageFiles.forEach((file) => {
    const objectUrl = URL.createObjectURL(file);
    uploadedPhotos.push({
      image: objectUrl,
      caption: `Your new memory — ${file.name}`,
      isUpload: true,
      objectUrl
    });
  });

  if (imageFiles.length > 0) {
    clearUploadsButton.hidden = false;
    uploadStatus.textContent = `${uploadedPhotos.length} local preview${uploadedPhotos.length === 1 ? "" : "s"} added. They're only visible in this browser session.`;
    renderPhotoCollections();
  } else if (selectedFiles.length === 0) {
    uploadStatus.textContent = "No photos selected. Your sample gallery is unchanged.";
  }
  if (rejectedCount > 0) {
    uploadStatus.textContent += ` ${rejectedCount} non-image file${rejectedCount === 1 ? " was" : "s were"} skipped.`;
  }
  photoUploadInput.value = "";
});

clearUploadsButton.addEventListener("click", () => {
  uploadedPhotos.forEach((photo) => URL.revokeObjectURL(photo.objectUrl));
  uploadedPhotos = [];
  clearUploadsButton.hidden = true;
  uploadStatus.textContent = "Local previews cleared. Your photos are unchanged.";
  renderPhotoCollections();
});

document.querySelector("#lightbox-close").addEventListener("click", () => photoLightbox.close());
document.querySelector("#lightbox-previous").addEventListener("click", () => moveLightbox(-1));
document.querySelector("#lightbox-next").addEventListener("click", () => moveLightbox(1));
photoLightbox.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") {
    event.preventDefault();
    moveLightbox(-1);
  } else if (event.key === "ArrowRight") {
    event.preventDefault();
    moveLightbox(1);
  } else if (event.key === "Escape") {
    photoLightbox.close();
  }
});
photoLightbox.addEventListener("click", (event) => {
  if (event.target === photoLightbox) photoLightbox.close();
});
window.addEventListener("pagehide", () => {
  uploadedPhotos.forEach((photo) => URL.revokeObjectURL(photo.objectUrl));
});

openSurpriseButton.addEventListener("click", openGift);
wishButton.addEventListener("click", makeWish);
blowButton.addEventListener("click", blowCandles);
mysteryButton.addEventListener("click", startSecretSurprise);
openingButton.addEventListener("click", enterWebsite);
musicToggle.addEventListener("click", () => {
  setMusicPlaying(musicToggle.getAttribute("aria-pressed") !== "true");
});
musicVolume.addEventListener("input", () => {
  birthdayAudio.volume = Number(musicVolume.value);
  sessionStorage.setItem("birthday-music-volume", musicVolume.value);
});
secretClose.addEventListener("click", () => {
  secretSurprise.hidden = true;
  secretSurprise.classList.remove("is-active", "is-dark", "is-dimmed");
});
secretReplay.addEventListener("click", () => {
  secretSurprise.hidden = true;
  secretSurprise.classList.remove("is-active", "is-dark", "is-dimmed");
  startSecretSurprise();
});
document.querySelector("#dialog-close").addEventListener("click", () => surpriseDialog.close());
document.querySelector("#dialog-again").addEventListener("click", () => {
  showRandomMessage();
  launchConfetti(45);
});
document.querySelector("#replay-button").addEventListener("click", () => {
  giftBox.classList.remove("is-open");
  candles.classList.remove("is-out");
  wishMade = false;
  wishButton.innerHTML = 'Make a wish <span aria-hidden="true">✨</span>';
  wishButton.removeAttribute("aria-label");
  wishFeedback.textContent = "Close your eyes first. Yes, actually close them.";
  blowButton.innerHTML = 'Blow the Candles <span aria-hidden="true">💨</span>';
  blowButton.removeAttribute("aria-label");
  cinematicOpening.hidden = false;
  cinematicOpening.classList.remove("is-leaving");
  cinemaEnvelope.classList.remove("is-open");
  openingButton.disabled = false;
  openingTyped.textContent = "";
  typeOpeningGreeting();
});

renderPhotoCollections();
updateCountdown();
window.setInterval(updateCountdown, 1000);
createOpeningStars();
createOpeningMemories();
createFriendshipHearts();
typeOpeningGreeting();

const savedVolume = sessionStorage.getItem("birthday-music-volume");
if (savedVolume !== null) {
  musicVolume.value = savedVolume;
  birthdayAudio.volume = Number(savedVolume);
} else {
  birthdayAudio.volume = Number(musicVolume.value);
}
window.setTimeout(() => musicPlayer.classList.add("is-visible"), 1300);
