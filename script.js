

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

// AUTOMATIC ENROLLMENT POPUP
const enquiryPopup = document.getElementById("enquiryPopup");

if (enquiryPopup) {
  // Open automatically when website loads
  enquiryPopup.classList.add("active");

  // Close when clicking outside the popup
  enquiryPopup.addEventListener("click", (event) => {
    if (event.target === enquiryPopup) {
      enquiryPopup.classList.remove("active");
    }
  });

  // Close button
  const closeEnquiry = document.getElementById("closeEnquiry");

  if (closeEnquiry) {
    closeEnquiry.addEventListener("click", () => {
      enquiryPopup.classList.remove("active");
    });
  }
}
