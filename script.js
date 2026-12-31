
// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");

    const isOpen = navigation.classList.contains("active");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );

    menuToggle.textContent = isOpen ? "✕" : "☰";
  });
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// COURSE ENROLMENT POPUP
const enquiryPopup = document.getElementById("enquiryPopup");
const closeEnquiry = document.getElementById("closeEnquiry");
const enrollButtons = document.querySelectorAll(".enroll-popup-btn");

if (enquiryPopup) {
  enrollButtons.forEach(button => {
    button.addEventListener("click", (event) => {
      event.preventDefault();
      enquiryPopup.classList.add("active");
    });
  });

  if (closeEnquiry) {
    closeEnquiry.addEventListener("click", () => {
      enquiryPopup.classList.remove("active");
    });
  }

  enquiryPopup.addEventListener("click", (event) => {
    if (event.target === enquiryPopup) {
      enquiryPopup.classList.remove("active");
    }
  });
}

function sendEnquiryToWhatsApp(event, form) {
    event.preventDefault();

    const fields = Array.from(
        form.querySelectorAll('input:not([type="hidden"]), select, textarea')
    );

    const values = fields.map(field => field.value.trim());

    const [name, phone, email, course, message] = values;

    const whatsappMessage =
        `Course related Enquiry\n\n` +
        `Name: ${name || "Not provided"}\n` +
        `Phone: ${phone || "Not provided"}\n` +
        `Email: ${email || "Not provided"}\n` +
        `Course: ${course || "Not selected"}\n` +
        `Message: ${message || "No message"}`;

    const whatsappURL =
        `https://wa.me/919468090400?text=${encodeURIComponent(whatsappMessage)}`;

    window.open(whatsappURL, "_blank");
}