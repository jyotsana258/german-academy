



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
