// Tahun otomatis & tanggal
const now = new Date();
document.getElementById("year").textContent = now.getFullYear();
document.getElementById("today").textContent = now.toLocaleDateString("id-ID", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

// Toggle menu mobile
const toggleNav = document.getElementById("toggleNav");
const navMenu = document.getElementById("navMenu");
toggleNav.addEventListener("click", () => {
  navMenu.classList.toggle("open");
  const expanded = toggleNav.getAttribute("aria-expanded") === "true";
  toggleNav.setAttribute("aria-expanded", !expanded);
});

// Carousel (logika baru pakai class active + opacity)
const items = document.querySelectorAll(".carousel-item");
let activeIndex = 0;

function showItem(index) {
  items.forEach((item, i) => {
    item.classList.toggle("active", i === index);
  });
  activeIndex = index;
}

document.getElementById("prevSlide").addEventListener("click", () => {
  let next = (activeIndex - 1 + items.length) % items.length;
  showItem(next);
});

document.getElementById("nextSlide").addEventListener("click", () => {
  let next = (activeIndex + 1) % items.length;
  showItem(next);
});

// Auto play
setInterval(() => {
  let next = (activeIndex + 1) % items.length;
  showItem(next);
}, 5000);

// Tampilkan pertama kali
showItem(0);

// Render cards
const articles = [
  {
    title: "Manfaat Ekonomi",
    excerpt:
      "Masyarakat pesisir mendapat tambahan pendapatan dari hasil tambak ramah lingkungan.",
  },
  {
    title: "Kelestarian Mangrove",
    excerpt:
      "Mangrove tetap lestari karena tambak terintegrasi dengan konservasi.",
  },
  {
    title: "Dukungan Akademisi",
    excerpt: "Universitas Mulawarman aktif mendampingi petani tambak.",
  },
];

const cardGrid = document.getElementById("cardGrid");
articles.forEach(({ title, excerpt }) => {
  const el = document.createElement("div");
  el.className = "card";
  el.innerHTML = `<h3>${title}</h3><p>${excerpt}</p>`;
  cardGrid.appendChild(el);
});
