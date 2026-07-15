// =========================
// ELEMENTS
// =========================

const tabs =
  document.querySelectorAll(".auth-tab");

const authViews =
  document.querySelectorAll(".auth-view");

const switchButtons =
  document.querySelectorAll("[data-switch]");

const signupForm =
  document.getElementById("signupForm");

const signinForm =
  document.getElementById("signinForm");

const formSteps =
  document.querySelectorAll(".form-step");

const stepItems =
  document.querySelectorAll(".step-item");

const stepLines =
  document.querySelectorAll(".step-line");

const stepDescription =
  document.getElementById("stepDescription");

let currentStep = 1;


// =========================
// AUTH MODE
// =========================

function changeAuthMode(mode) {

  tabs.forEach((tab) => {

    tab.classList.toggle(
      "active",
      tab.dataset.mode === mode
    );

  });


  authViews.forEach((view) => {

    view.classList.remove("active");

  });


  if (mode === "signin") {

    document
      .getElementById("signinView")
      .classList.add("active");

  } else {

    document
      .getElementById("signupView")
      .classList.add("active");

  }

}


// =========================
// READ URL
// =========================

const params =
  new URLSearchParams(window.location.search);

const initialMode =
  params.get("mode") || "signin";

changeAuthMode(initialMode);


// =========================
// TAB EVENTS
// =========================

tabs.forEach((tab) => {

  tab.addEventListener("click", () => {

    changeAuthMode(tab.dataset.mode);

  });

});


switchButtons.forEach((button) => {

  button.addEventListener("click", () => {

    changeAuthMode(button.dataset.switch);

  });

});


// =========================
// STEP VALIDATION
// =========================

function validateCurrentStep() {

  const currentStepElement =
    document.querySelector(
      `.form-step[data-step="${currentStep}"]`
    );

  const requiredFields =
    currentStepElement.querySelectorAll(
      "[required]"
    );


  for (const field of requiredFields) {

    if (!field.checkValidity()) {

      field.reportValidity();

      return false;

    }

  }


  if (currentStep === 1) {

    const password =
      document.getElementById("password").value;

    const confirmPassword =
      document.getElementById(
        "confirmPassword"
      ).value;


    if (password.length < 8) {

      alert(
        "Password must contain at least 8 characters."
      );

      return false;

    }


    if (password !== confirmPassword) {

      alert(
        "Passwords do not match."
      );

      return false;

    }

  }


  return true;

}


// =========================
// UPDATE STEP
// =========================

function updateStep() {

  formSteps.forEach((step) => {

    step.classList.toggle(
      "active",
      Number(step.dataset.step) === currentStep
    );

  });


  stepItems.forEach((item, index) => {

    const stepNumber = index + 1;

    item.classList.remove(
      "active",
      "completed"
    );


    if (stepNumber === currentStep) {

      item.classList.add("active");

    }


    if (stepNumber < currentStep) {

      item.classList.add("completed");

      item.querySelector(
        ".step-circle"
      ).textContent = "✓";

    }

  });


  stepLines.forEach((line, index) => {

    line.classList.toggle(
      "completed",
      index < currentStep - 1
    );

  });


  const descriptions = {

    1: "Step 1 of 3 — Account",

    2: "Step 2 of 3 — Body & Goal",

    3: "Step 3 of 3 — Lifestyle & Diet"

  };


  stepDescription.textContent =
    descriptions[currentStep];


  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

}


// =========================
// NEXT BUTTON
// =========================

document
  .querySelectorAll(".next-button")
  .forEach((button) => {

    button.addEventListener(
      "click",
      () => {

        if (!validateCurrentStep()) {
          return;
        }


        if (currentStep < 3) {

          currentStep++;

          updateStep();

        }

      }
    );

  });


// =========================
// BACK BUTTON
// =========================

document
  .querySelectorAll(".back-button")
  .forEach((button) => {

    button.addEventListener(
      "click",
      () => {

        if (currentStep > 1) {

          currentStep--;

          updateStep();

        }

      }
    );

  });


// =========================
// PASSWORD VISIBILITY
// =========================

document
  .querySelectorAll(".password-toggle")
  .forEach((button) => {

    button.addEventListener(
      "click",
      () => {

        const input =
          document.getElementById(
            button.dataset.target
          );


        input.type =
          input.type === "password"
            ? "text"
            : "password";

      }
    );

  });


// =========================
// SIGN IN
// =========================

signinForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();


    const loginData = {

      email:
        document
          .getElementById("loginEmail")
          .value,

      password:
        document
          .getElementById("loginPassword")
          .value

    };


    console.log(
      "Sign in data:",
      loginData
    );


    alert(
      "Frontend sign-in form is working. Next, connect this to your backend API."
    );

  }
);


// =========================
// CREATE ACCOUNT
// =========================

signupForm.addEventListener(
  "submit",
  (event) => {

    event.preventDefault();


    if (!validateCurrentStep()) {
      return;
    }


    const formData =
      new FormData(signupForm);


    const userData =
      Object.fromEntries(
        formData.entries()
      );


    console.log(
      "New FitSync user:",
      userData
    );


    alert(
      "Registration form completed successfully. Next, send this data to your backend API."
    );

  }
);