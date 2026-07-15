// =====================================================
// FITSYNC AI - LANDING PAGE JAVASCRIPT
// =====================================================


// =====================================================
// MOBILE NAVIGATION
// =====================================================

const menuButton = document.getElementById("menuButton");
const navLinks = document.getElementById("navLinks");


// Open / close mobile navigation

if (menuButton && navLinks) {

  menuButton.addEventListener("click", () => {

    const isOpen =
      navLinks.classList.toggle("mobile-open");


    // Update accessibility state

    menuButton.setAttribute(
      "aria-expanded",
      isOpen
    );


    // Change menu icon

    menuButton.textContent =
      isOpen ? "✕" : "☰";

  });

}


// =====================================================
// CLOSE MOBILE MENU AFTER CLICKING NAVIGATION LINK
// =====================================================

const navigationLinks =
  document.querySelectorAll(".nav-links a");


navigationLinks.forEach((link) => {

  link.addEventListener("click", () => {

    if (!navLinks || !menuButton) {
      return;
    }


    navLinks.classList.remove("mobile-open");


    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );


    menuButton.textContent = "☰";

  });

});


// =====================================================
// CLOSE MOBILE MENU WHEN CLICKING OUTSIDE
// =====================================================

document.addEventListener("click", (event) => {

  if (!navLinks || !menuButton) {
    return;
  }


  const clickedInsideNavigation =
    navLinks.contains(event.target);


  const clickedMenuButton =
    menuButton.contains(event.target);


  if (
    !clickedInsideNavigation &&
    !clickedMenuButton
  ) {

    navLinks.classList.remove("mobile-open");


    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );


    menuButton.textContent = "☰";

  }

});


// =====================================================
// CLOSE MOBILE MENU WITH ESCAPE KEY
// =====================================================

document.addEventListener("keydown", (event) => {

  if (event.key !== "Escape") {
    return;
  }


  if (!navLinks || !menuButton) {
    return;
  }


  navLinks.classList.remove("mobile-open");


  menuButton.setAttribute(
    "aria-expanded",
    "false"
  );


  menuButton.textContent = "☰";

});


// =====================================================
// RESET MOBILE MENU WHEN SCREEN BECOMES DESKTOP SIZE
// =====================================================

window.addEventListener("resize", () => {

  if (
    window.innerWidth > 900 &&
    navLinks &&
    menuButton
  ) {

    navLinks.classList.remove("mobile-open");


    menuButton.setAttribute(
      "aria-expanded",
      "false"
    );


    menuButton.textContent = "☰";

  }

});


// =====================================================
// SMOOTH SCROLLING FOR INTERNAL LINKS
// =====================================================

const internalLinks =
  document.querySelectorAll('a[href^="#"]');


internalLinks.forEach((link) => {

  link.addEventListener("click", (event) => {

    const targetId =
      link.getAttribute("href");


    // Ignore empty hash links

    if (
      !targetId ||
      targetId === "#"
    ) {

      return;

    }


    const targetElement =
      document.querySelector(targetId);


    if (!targetElement) {
      return;
    }


    event.preventDefault();


    const navbarHeight =
      document
        .querySelector(".navbar")
        ?.offsetHeight || 0;


    const targetPosition =
      targetElement.getBoundingClientRect().top +
      window.scrollY -
      navbarHeight;


    window.scrollTo({

      top: targetPosition,

      behavior: "smooth"

    });

  });

});


// =====================================================
// FAQ ACCORDION
// =====================================================

const faqItems =
  document.querySelectorAll(".faq-item");


faqItems.forEach((item) => {

  const question =
    item.querySelector(".faq-question");


  const answer =
    item.querySelector(".faq-answer");


  const icon =
    item.querySelector(".faq-icon");


  if (
    !question ||
    !answer
  ) {

    return;

  }


  // Accessibility setup

  question.setAttribute(
    "aria-expanded",
    "false"
  );


  question.addEventListener("click", () => {


    const isCurrentlyOpen =
      item.classList.contains("active");


    // -----------------------------------------
    // Close every FAQ item
    // -----------------------------------------

    faqItems.forEach((faqItem) => {


      faqItem.classList.remove("active");


      const faqQuestion =
        faqItem.querySelector(
          ".faq-question"
        );


      const faqAnswer =
        faqItem.querySelector(
          ".faq-answer"
        );


      const faqIcon =
        faqItem.querySelector(
          ".faq-icon"
        );


      if (faqQuestion) {

        faqQuestion.setAttribute(
          "aria-expanded",
          "false"
        );

      }


      if (faqAnswer) {

        faqAnswer.style.maxHeight = null;

      }


      if (faqIcon) {

        faqIcon.textContent = "+";

      }


    });


    // -----------------------------------------
    // Open clicked FAQ if it was previously closed
    // -----------------------------------------

    if (!isCurrentlyOpen) {


      item.classList.add("active");


      question.setAttribute(
        "aria-expanded",
        "true"
      );


      answer.style.maxHeight =
        answer.scrollHeight + "px";


      if (icon) {

        icon.textContent = "−";

      }


    }


  });

});


// =====================================================
// SCROLL REVEAL ANIMATION
// =====================================================

const elementsToReveal =
  document.querySelectorAll(

    [
      ".feature-card",
      ".step",
      ".review-card",
      ".faq-item",
      ".cta-card"
    ].join(",")

  );


// Add reveal class

elementsToReveal.forEach((element) => {

  element.classList.add("reveal");

});


// Check whether IntersectionObserver is supported

if ("IntersectionObserver" in window) {


  const observer =
    new IntersectionObserver(

      (entries, observerInstance) => {


        entries.forEach((entry) => {


          if (entry.isIntersecting) {


            entry.target.classList.add(
              "visible"
            );


            // Stop observing after reveal

            observerInstance.unobserve(
              entry.target
            );


          }


        });


      },

      {

        threshold: 0.12,

        rootMargin:
          "0px 0px -40px 0px"

      }

    );


  elementsToReveal.forEach((element) => {

    observer.observe(element);

  });


} else {


  // Fallback for older browsers

  elementsToReveal.forEach((element) => {

    element.classList.add("visible");

  });


}


// =====================================================
// NAVBAR SCROLL EFFECT
// =====================================================

const navbar =
  document.querySelector(".navbar");


function updateNavbar() {


  if (!navbar) {
    return;
  }


  if (window.scrollY > 50) {


    navbar.style.background =
      "rgba(7, 8, 13, 0.97)";


    navbar.style.boxShadow =
      "0 10px 30px rgba(0, 0, 0, 0.18)";


  } else {


    navbar.style.background =
      "rgba(7, 8, 13, 0.90)";


    navbar.style.boxShadow =
      "none";


  }


}


// Run once when page loads

updateNavbar();


// Run when user scrolls

window.addEventListener(
  "scroll",
  updateNavbar,
  {
    passive: true
  }
);


// =====================================================
// ACTIVE NAVIGATION LINK WHILE SCROLLING
// =====================================================

const pageSections =
  document.querySelectorAll(
    "main section[id]"
  );


function updateActiveNavigation() {


  let currentSection = "";


  pageSections.forEach((section) => {


    const sectionTop =
      section.offsetTop - 180;


    const sectionHeight =
      section.offsetHeight;


    if (

      window.scrollY >= sectionTop &&

      window.scrollY <
        sectionTop + sectionHeight

    ) {


      currentSection =
        section.getAttribute("id");


    }


  });


  navigationLinks.forEach((link) => {


    link.classList.remove("active");


    const linkTarget =
      link.getAttribute("href");


    if (
      linkTarget ===
      `#${currentSection}`
    ) {


      link.classList.add("active");


    }


  });


}


// Update navigation while scrolling

window.addEventListener(

  "scroll",

  updateActiveNavigation,

  {
    passive: true
  }

);


// Run once on initial page load

updateActiveNavigation();


// =====================================================
// FAQ HEIGHT FIX ON WINDOW RESIZE
// =====================================================

window.addEventListener("resize", () => {


  const openFAQ =
    document.querySelector(
      ".faq-item.active .faq-answer"
    );


  if (openFAQ) {


    openFAQ.style.maxHeight =
      openFAQ.scrollHeight + "px";


  }


});