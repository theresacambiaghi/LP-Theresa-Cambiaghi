const gallery = document.querySelector(".service-gallery");
const cards = [...gallery.querySelectorAll("article")];
const controls = document.querySelector(".gallery-controls");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
let activeIndex = 1;

function centerCard(index, behavior = "instant") {
  const card = cards[index];
  gallery.scrollTo({ left: card.offsetLeft - gallery.offsetLeft - (gallery.clientWidth - card.offsetWidth) / 2, behavior });
}

function highlightClosestCard() {
  const galleryBounds = gallery.getBoundingClientRect();
  const center = galleryBounds.left + galleryBounds.width / 2;
  let nearestDistance = Infinity;
  cards.forEach((card, index) => {
    const bounds = card.getBoundingClientRect();
    const distance = Math.abs(bounds.left + bounds.width / 2 - center);
    if (distance < nearestDistance) {
      nearestDistance = distance;
      activeIndex = index;
    }
  });
  cards.forEach((card, index) => card.classList.toggle("active", index === activeIndex));
}

controls.hidden = false;
centerCard(activeIndex);
highlightClosestCard();
gallery.addEventListener("scroll", highlightClosestCard, { passive: true });
controls.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  const next = (activeIndex + Number(button.dataset.step) + cards.length) % cards.length;
  centerCard(next, reducedMotion.matches ? "instant" : "smooth");
});

document.querySelector("#assessment-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const values = new FormData(event.currentTarget);
  const notes = values.get("observacao").trim();
  const lines = [
    "Olá! Gostaria de agendar uma aula avaliativa.",
    `Nome: ${values.get("nome").trim()}`,
    `WhatsApp: ${values.get("whatsapp").trim()}`,
    `Objetivo: ${values.get("objetivo")}`,
    `Melhor horário: ${values.get("horario")}`,
  ];
  if (notes) lines.push(`Observação: ${notes}`);
  const url = new URL("https://wa.me/5561991429900");
  url.searchParams.set("text", lines.join("\n"));
  window.location.assign(url.href);
});
