// SMOOTH SCROLL
const scrollBtn = document.querySelector(".scroll-btn");
const invitationSection = document.querySelector("#invitation");
if (scrollBtn && invitationSection) {
  scrollBtn.addEventListener("click", () => invitationSection.scrollIntoView({ behavior: "smooth" }));
}

// INTERSECTION OBSERVER FOR CARDS
const cards = document.querySelectorAll(".card");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) entry.target.classList.add("in-view");
    });
  }, { threshold: 0.2 });
  cards.forEach(card => observer.observe(card));
} else {
  cards.forEach(card => card.classList.add("in-view"));
}

// COUNTDOWN
const targetDate = new Date("2026-02-14T09:00:00");
const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");
const secondsEl = document.getElementById("seconds");
const timeBoxes = document.querySelectorAll(".time-box");

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;
  if (diff <= 0) {
    daysEl.textContent = "00"; hoursEl.textContent = "00"; minutesEl.textContent = "00"; secondsEl.textContent = "00";
    return;
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / (60 * 60 * 24));
  const hours = Math.floor((totalSeconds / (60 * 60)) % 24);
  const minutes = Math.floor((totalSeconds / 60) % 60);
  const seconds = Math.floor(totalSeconds % 60);
  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");
  secondsEl.textContent = String(seconds).padStart(2, "0");

  timeBoxes.forEach(box => {
    box.classList.remove("pulse");
    void box.offsetWidth;
    box.classList.add("pulse");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

// RSVP FORM (sederhana)
const rsvpForm = document.getElementById("rsvp-form");
if (rsvpForm) {
  rsvpForm.addEventListener("submit", event => {
    event.preventDefault();
    const name = document.getElementById("name").value.trim();
    const status = document.getElementById("status").value;
    const msg = document.getElementById("message").value.trim();
    if (!name || !status) {
      alert("Tolong isi nama dan status kehadiran dulu.");
      return;
    }
    let text = `Terima kasih, ${name}!\n`;
    text += status === "hadir" ? "Senang banget kalau bisa hadir 🤍\n" : "Semoga lain waktu bisa bersilaturahmi langsung 🤍\n";
    if (msg) text += `\nUcapan kamu:\n"${msg}"`;
    alert(text);
    rsvpForm.reset();
  });
}

// MUSIC TOGGLE
const musicToggle = document.querySelector(".music-toggle");
const bgMusic = document.getElementById("bg-music");
if (musicToggle && bgMusic) {
  let isPlaying = false;
  musicToggle.addEventListener("click", async () => {
    try {
      if (!isPlaying) {
        await bgMusic.play();
        isPlaying = true;
        musicToggle.classList.add("active");
      } else {
        bgMusic.pause();
        isPlaying = false;
        musicToggle.classList.remove("active");
      }
    } catch (e) {
      console.error("Gagal play musik:", e);
      alert("Browser ngeblok auto-play. Klik lagi untuk coba mainkan musik.");
    }
  });
}

// GUESTS: TOGGLE + COPY
const toggleGuestsBtn = document.getElementById("toggle-guests");
const guestList = document.getElementById("guest-list");

if (toggleGuestsBtn && guestList) {
  let expanded = false;
  toggleGuestsBtn.addEventListener("click", () => {
    expanded = !expanded;
    guestList.classList.toggle("expanded", expanded);
    toggleGuestsBtn.textContent = expanded ? "Sembunyikan" : "Tampilkan Semua";
    guestList.setAttribute("aria-hidden", String(!expanded));
    if (expanded) guestList.scrollIntoView({ behavior: "smooth", block: "center" });
  });
}



