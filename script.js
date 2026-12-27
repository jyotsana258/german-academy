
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

// OPEN POPUP
if (openEnquiry && enquiryPopup) {
  openEnquiry.addEventListener("click", () => {
    enquiryPopup.classList.add("active");
  });
}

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
