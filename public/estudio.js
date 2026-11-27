const gallery = document.querySelector(".service-gallery");
const cards = [...gallery.querySelectorAll("article")];
const controls = document.querySelector(".gallery-controls");
let activeIndex = 0;

function showService(index) {
  activeIndex = (index + cards.length) % cards.length;
  cards.forEach((card, position) => {
    const offset = (position - activeIndex + cards.length + 1) % cards.length - 1;
    const previousOffset = Number(card.dataset.position);
    card.classList.toggle("wrap-slide", Math.abs(previousOffset - offset) > 1);
    card.dataset.position = offset;
    card.classList.toggle("offstage", offset > 2);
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

const reviews = document.querySelector("#reviews-track");
const reviewControls = document.querySelector(".reviews-controls");
const reviewCards = [...reviews.children];
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

reviews.querySelectorAll(".review-avatar img").forEach((avatar) => {
  const showAvatar = () => { avatar.hidden = avatar.naturalWidth === 0; };
  avatar.addEventListener("load", showAvatar);
  if (avatar.complete) showAvatar();
});

function updateReviewControls() {
  const max = reviews.scrollWidth - reviews.clientWidth;
  reviewControls.querySelector('[data-review-step="-1"]').disabled = reviews.scrollLeft <= 1;
  reviewControls.querySelector('[data-review-step="1"]').disabled = reviews.scrollLeft >= max - 1;
}

reviewControls.hidden = false;
reviewControls.addEventListener("click", (event) => {
  const button = event.target.closest("[data-review-step]");
  if (!button) return;
  const distance = reviewCards[1].offsetLeft - reviewCards[0].offsetLeft;
  reviews.scrollBy({
    left: distance * Number(button.dataset.reviewStep),
    behavior: reduceMotion.matches ? "instant" : "smooth",
  });
});
reviews.addEventListener("scroll", updateReviewControls, { passive: true });
new ResizeObserver(updateReviewControls).observe(reviews);
updateReviewControls();

const menu = document.querySelector(".menu-toggle");
const navigation = document.querySelector("#main-nav");

function setMenu(open) {
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menu.addEventListener("click", () => setMenu(menu.getAttribute("aria-expanded") === "false"));
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.getAttribute("aria-expanded") === "true") {
    setMenu(false);
    menu.focus();
  }
});
