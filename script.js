
// MOBILE MENU
const menuToggle = document.getElementById("menuToggle");
const navigation = document.getElementById("navigation");

if (menuToggle && navigation) {
  menuToggle.addEventListener("click", () => {
    navigation.classList.toggle("active");
  });
}

// FOOTER YEAR
const yearElement = document.getElementById("year");

if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// ENROLLMENT POPUP
const enquiryPopup = document.getElementById("enquiryPopup");
const closeEnquiry = document.getElementById("closeEnquiry");

// OPEN POPUP FROM BOTH BUTTONS
const openEnquiryButtons = document.querySelectorAll(
  ".open-enquiry, #openEnquiry"
);

openEnquiryButtons.forEach((button) => {
  button.addEventListener("click", () => {
    if (enquiryPopup) {
      enquiryPopup.classList.add("active");
    }
  });
});

// CLOSE POPUP
if (closeEnquiry && enquiryPopup) {
  closeEnquiry.addEventListener("click", () => {
    enquiryPopup.classList.remove("active");
  });
}

// CLICK OUTSIDE TO CLOSE
if (enquiryPopup) {
  enquiryPopup.addEventListener("click", (event) => {
    if (event.target === enquiryPopup) {
      enquiryPopup.classList.remove("active");
    }
  });
}
