// Daftar sertifikat: ganti title dan src (taruh gambar di assets/img/)
const CERTS = [
  { title: "Sertifikat Pelatihan 1", src: "" },
  { title: "Sertifikat Seminar 2", src: "" },
  { title: "Sertifikat Pelatihan 3", src: "" }
];

const $ = (s) => document.querySelector(s);
const root = document.documentElement;

// Loader dengan persentase
let p = 0;
const tick = setInterval(() => {
  p = Math.min(100, p + 8 + Math.random() * 10);
  $("#bar").style.width = p + "%";
  $("#pct").textContent = Math.round(p) + "%";
  if (p >= 100) { clearInterval(tick); setTimeout(() => $("#loader").classList.add("done"), 250); }
}, 90);

// Tema terang/gelap
try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (e) {}
const icon = () => ($("#theme").textContent = root.dataset.theme === "dark" ? "☀" : "☾");
icon();
$("#theme").onclick = () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  icon();
};

// Menu mobile
$("#burger").onclick = () => $("#menu").classList.toggle("open");
$("#menu").onclick = () => $("#menu").classList.remove("open");

// Carousel sertifikat + zoom
const track = $("#track");
CERTS.forEach((c) => {
  const f = document.createElement("figure");
  f.innerHTML = (c.src ? `<img src="${c.src}" alt="${c.title}">` : `<div class="ph">Gambar sertifikat</div>`) + `<figcaption>${c.title}</figcaption>`;
  if (c.src) f.onclick = () => { $("#zoom img").src = c.src; $("#zoom").hidden = false; };
  track.appendChild(f);
});
const step = () => track.clientWidth * 0.7;
$("#prev").onclick = () => track.scrollBy({ left: -step(), behavior: "smooth" });
$("#next").onclick = () => track.scrollBy({ left: step(), behavior: "smooth" });
$("#zoom").onclick = () => ($("#zoom").hidden = true);
document.addEventListener("keydown", (e) => { if (e.key === "Escape") $("#zoom").hidden = true; });
