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
const openEnquiry = document.getElementById("openEnquiry");
const closeEnquiry = document.getElementById("closeEnquiry");
const enquiryPopup = document.getElementById("enquiryPopup");

if (openEnquiry && enquiryPopup) {
  openEnquiry.addEventListener("click", () => {
    enquiryPopup.classList.add("active");
  });
}

if (closeEnquiry && enquiryPopup) {
  closeEnquiry.addEventListener("click", () => {
    enquiryPopup.classList.remove("active");
  });
}

// CLOSE WHEN CLICKING OUTSIDE
if (enquiryPopup) {
  enquiryPopup.addEventListener("click", (event) => {
    if (event.target === enquiryPopup) {
      enquiryPopup.classList.remove("active");
    }
  });
}