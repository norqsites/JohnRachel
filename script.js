const text = `It all started with a simple hello.
A moment so small, yet so powerful.

Two hearts crossed paths,
and quietly… a beautiful story began.`;

const speed = 45;
let index = 0;
let started = false;

const target = document.getElementById("typewriter");

function typeWriter() {
  if (index < text.length) {
    target.textContent += text.charAt(index);
    index++;
    setTimeout(typeWriter, speed);
  }
}

// Start typing only when section is visible
const observer = new IntersectionObserver(entries => {
  if (entries[0].isIntersecting && !started) {
    started = true;
    typeWriter();
  }
}, { threshold: 0.6 });

observer.observe(document.querySelector(".story"));


const photoCard = document.querySelector(".photo-card");

const photoObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        photoCard.classList.add("show");
      } else {
        photoCard.classList.remove("show");
      }
    });
  },
  { threshold: 0.4 }
);

photoObserver.observe(document.querySelector(".photo-section"));

const section = document.querySelector(".ring-section");
const ring = document.getElementById("ring");
const couple = document.getElementById("couple");
const date = document.getElementById("date");

window.addEventListener("scroll", () => {
  const rect = section.getBoundingClientRect();
  const progress = Math.min(
    Math.max(-rect.top / (rect.height - window.innerHeight), 0),
    1
  );

  // RESET ALL
  ring.style.opacity = 0;
  couple.style.opacity = 0;
  date.style.opacity = 0;

  // 💍 RING
  if (progress <= 0.33) {
    ring.style.opacity = 1;
    ring.style.transform = "scale(1)";
  }

  // 💑 COUPLE
  else if (progress > 0.33 && progress <= 0.66) {
    couple.style.opacity = 1;
    couple.style.transform = "scale(1)";
  }

  // 📅 OFFICIAL DATE
  else if (progress > 0.66) {
    date.style.opacity = 1;
    date.style.transform = "translateY(0)";
  }
});


// TIMELINE ANIMATION + PARALLAX
const timelineItems = document.querySelectorAll(".timeline-item");
const timelineSection = document.querySelector(".timeline-section");

const timelineObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
      }
    });
  },
  { threshold: 0.3 }
);

timelineItems.forEach(item => timelineObserver.observe(item));

// Background parallax
window.addEventListener("scroll", () => {
  const rect = timelineSection.getBoundingClientRect();
  const offset = rect.top * 0.15;
  timelineSection.style.setProperty(
    "--bg-shift",
    `${offset}px`
  );
  timelineSection.querySelector("::before");
});


const blessingsText = `We hope to see you there,
to celebrate love, laughter, and togetherness.

With your blessings and best wishes,
we begin this beautiful new chapter.

With love,
Family & Friends 🤍`;

const blessingsTarget = document.getElementById("blessings-text");
let bIndex = 0;
let blessingsStarted = false;

// function typeBlessings() {
//   if (bIndex < blessingsText.length) {
//     blessingsTarget.textContent += blessingsText.charAt(bIndex);
//     bIndex++;
//     setTimeout(typeBlessings, 70);
//   }
// }
function typeBlessings() {
  if (bIndex < blessingsText.length) {
    blessingsTarget.textContent += blessingsText.charAt(bIndex);
    bIndex++;
    setTimeout(typeBlessings, 70); // slowed speed
  } else {
    // STOP CURSOR AFTER TYPING ENDS
    blessingsTarget.classList.add("done");
  }
}

const blessingsObserver = new IntersectionObserver(
  entries => {
    if (entries[0].isIntersecting && !blessingsStarted) {
      blessingsStarted = true;
      typeBlessings();
    }
  },
  { threshold: 0.6 }
);

blessingsObserver.observe(document.querySelector(".blessings-section"));
