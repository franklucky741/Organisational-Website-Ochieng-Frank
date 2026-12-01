const defaults = {
  organisation: "Community Forward",
  heroTitle: "Together, we build a brighter future.",
  heroIntro: "We bring people and opportunities together to create stronger, healthier and more hopeful communities.",
  heroStat: "25+",
  heroStatLabel: "community projects",
  aboutLead: "We are a community-led organisation creating practical solutions where they matter most.",
  aboutText: "Our work is rooted in dignity, partnership and local knowledge. We listen first, act together and measure progress in the lives we help improve.",
  statOne: "1,200+",
  statOneLabel: "people reached",
  statTwo: "18",
  statTwoLabel: "partner organisations",
  statThree: "8",
  statThreeLabel: "active programmes",
  email: "hello@communityforward.org",
  phone: "+00 000 000 000",
  address: "Add your organisation address"
};

let data = { ...defaults, ...JSON.parse(localStorage.getItem("organisationWebsite") || "{}") };

function setText(id, value) {
  const element = document.getElementById(id);
  if (element) element.textContent = value;
}

function render() {
  setText("headerName", data.organisation);
  setText("footerName", data.organisation);
  setText("copyrightName", data.organisation);
  setText("heroTitle", data.heroTitle);
  setText("heroIntro", data.heroIntro);
  setText("heroStat", data.heroStat);
  setText("heroStatLabel", data.heroStatLabel);
  setText("aboutLead", data.aboutLead);
  setText("aboutText", data.aboutText);
  setText("statOne", data.statOne);
  setText("statOneLabel", data.statOneLabel);
  setText("statTwo", data.statTwo);
  setText("statTwoLabel", data.statTwoLabel);
  setText("statThree", data.statThree);
  setText("statThreeLabel", data.statThreeLabel);
  setText("contactAddress", data.address);

  const email = document.getElementById("contactEmail");
  email.textContent = data.email;
  email.href = `mailto:${data.email}`;

  const phone = document.getElementById("contactPhone");
  phone.textContent = data.phone;
  phone.href = `tel:${data.phone.replace(/[^+0-9]/g, "")}`;

  document.title = `${data.organisation} | Organisation`;
}

const dialog = document.getElementById("editDialog");
const form = document.getElementById("editForm");

function fillForm() {
  Object.entries(data).forEach(([key, value]) => {
    if (form.elements[key]) form.elements[key].value = value;
  });
}

document.getElementById("editButton").addEventListener("click", () => {
  fillForm();
  dialog.showModal();
});

document.getElementById("closeDialog").addEventListener("click", () => dialog.close());

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(form);
  data = Object.fromEntries(formData.entries());
  localStorage.setItem("organisationWebsite", JSON.stringify(data));
  render();
  dialog.close();
});

document.getElementById("resetButton").addEventListener("click", () => {
  if (confirm("Reset all website information to the original example?")) {
    data = { ...defaults };
    localStorage.removeItem("organisationWebsite");
    render();
    fillForm();
  }
});

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");
menuButton.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

const slides = [
  { src: "IMG-20251228-WA0076.jpg", alt: "Community members working together" },
  { src: "IMG-20260919-WA0009.jpg", alt: "Ochieng Frank standing outdoors in a suit" }
];
const slideshow = document.getElementById("photoSlideshow");
const heroImage = document.getElementById("heroImage");
const slideStatus = document.getElementById("slideStatus");
let currentSlide = 0;

function showSlide(index) {
  currentSlide = (index + slides.length) % slides.length;
  heroImage.src = slides[currentSlide].src;
  heroImage.alt = slides[currentSlide].alt;
  slideStatus.textContent = `${currentSlide + 1} / ${slides.length}`;
}

document.getElementById("previousSlide").addEventListener("click", () => showSlide(currentSlide - 1));
document.getElementById("nextSlide").addEventListener("click", () => showSlide(currentSlide + 1));

window.setInterval(() => {
  if (!document.hidden && !slideshow.matches(":hover") && !slideshow.contains(document.activeElement)) {
    showSlide(currentSlide + 1);
  }
}, 5000);

document.getElementById("year").textContent = new Date().getFullYear();
render();
