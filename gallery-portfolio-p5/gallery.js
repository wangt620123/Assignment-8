const gallery = document.querySelector("#gallery");
const frames = [...gallery.querySelectorAll(".frame")];
const count = document.querySelector("#gallery-count");
const projectLink = document.querySelector("#gallery-link");
const navLinks = document.querySelectorAll(".site-header nav a");
const panels = document.querySelectorAll(".portfolio-panel");
let current = 0;

function showArtwork(step) {
  current = (current + step + frames.length) % frames.length;

  // 0 is the closest frame
  frames.forEach((frame, index) => {
    const depth = (current - index + frames.length) % frames.length;
    frame.dataset.depth = depth;
    frame.hidden = depth > 3;
  });

  const frame = frames[current];
  count.textContent = `${String(current + 1).padStart(2, "0")} / ${String(frames.length).padStart(2, "0")}`;
  projectLink.textContent = frame.getAttribute("aria-label");
  projectLink.href = frame.getAttribute("href");
}

gallery.querySelector(".previous").addEventListener("click", () => showArtwork(-1));
gallery.querySelector(".next").addEventListener("click", () => showArtwork(1));
showArtwork(0);

// The wall scrolls a little slowe
function updateScroll() {
  const shift = Math.min(window.scrollY * 0.14, gallery.offsetHeight * 0.085);
  gallery.style.setProperty("--wall-shift", `${shift}px`);

  let active = "explore";
  for (const panel of panels) {
    if (panel.getBoundingClientRect().top <= window.innerHeight * 0.45) active = panel.id;
  }
  for (const link of navLinks) {
    if (link.hash === "#" + active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}

window.addEventListener("scroll", updateScroll, { passive: true });
window.addEventListener("resize", updateScroll);
updateScroll();
