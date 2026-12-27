
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

menuToggle.addEventListener("click", () => {
  const isOpen = navigation.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "Close navigation" : "Open navigation"
  );
});

navigation.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navigation.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

// Replace this with your cousin's WhatsApp number.
// Include country code without + or spaces.
const whatsappNumber = "919468090400";

document.getElementById("whatsappLink").href =
  "https://wa.me/" + whatsappNumber +
  "?text=" + encodeURIComponent(
    "Hello! I am interested in your German language classes."
  );
