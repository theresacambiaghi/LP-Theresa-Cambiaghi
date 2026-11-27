const gallery = document.querySelector(".service-gallery");
const cards = [...gallery.querySelectorAll("article")];
const controls = document.querySelector(".gallery-controls");
let activeIndex = 1;

function showService(index) {
  activeIndex = (index + cards.length) % cards.length;
  cards.forEach((card, position) => {
    const offset = (position - activeIndex + cards.length + 1) % cards.length - 1;
    card.dataset.position = offset;
    card.classList.toggle("active", offset === 0);
    card.setAttribute("aria-hidden", offset !== 0);
  });
}

showService(activeIndex);
gallery.classList.add("is-interactive");
controls.hidden = false;
controls.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-step]");
  if (button) showService(activeIndex + Number(button.dataset.step));
});
