
//----------------Form validation---------------------------------------

const form = document.querySelector("#registration-form");
const nameInput = document.querySelector("#full-name");
const emailInput = document.querySelector("#email");
const passwordInput = document.querySelector("#password");
const passwordStrength = document.querySelector("#password-strength");
const phoneInput = document.querySelector("#phone");
const dobInput = document.querySelector("#dob");
const portfolioInput = document.querySelector("#portfolio-link");
const skillInputs = document.querySelectorAll('input[name="skills"]');
const selectedSkillsList = document.querySelector("#selected-skills-list");
const resumeInput = document.querySelector("#resume");
const positionInput = document.querySelector("#position");
const milestoneInput = document.querySelector("#milestone");
const introInput = document.querySelector("#intro");
const introCounter = document.querySelector("#intro-counter");
const submitBtn = document.querySelector(".submit-btn");

const confirmModal = document.querySelector("#confirm-modal");
const modalSummary = document.querySelector("#modal-summary");
const confirmYesBtn = document.querySelector("#confirm-yes-btn");
const confirmCancelBtn = document.querySelector("#confirm-cancel-btn");
const successMessage = document.querySelector("#success-message");

const tabContainer = document.querySelector("#info-tabs");
const allTabButtons = document.querySelectorAll(".tab-btn");
const allTabPanels = document.querySelectorAll(".tab-content");

const nameError = document.querySelector("#name-error");
const emailError = document.querySelector("#email-error");
const passwordError = document.querySelector("#password-error");
const phoneError = document.querySelector("#phone-error");
const dobError = document.querySelector("#dob-error");
const portfolioError = document.querySelector("#portfolio-error");
const skillsError = document.querySelector("#skills-error");
const resumeError = document.querySelector("#resume-error");
const positionError = document.querySelector("#position-error");
const milestoneError = document.querySelector("#milestone-error");
const introError = document.querySelector("#intro-error");
// ----------------  Tabs ----------------

tabContainer.addEventListener("click", (event) => {
 
  if (event.target.classList.contains("tab-btn")) {
    const targetTabId = event.target.dataset.tab; 

  
    allTabButtons.forEach((btn) => btn.classList.remove("active"));
    event.target.classList.add("active");

  
    allTabPanels.forEach((panel) => panel.classList.add("hidden"));
    document.querySelector(`#${targetTabId}`).classList.remove("hidden");
  }
});



let isValid = true;

// -- Error Message Function --- 
function handleErrorMessage(errorElem, errorMessage) {
  errorElem.textContent = errorMessage;
  if (errorMessage !== "") {
    isValid = false;
  }
}

// ---------------- Field Functions (Used for BOTH Live & Submit) ----------------

function validateName() {
  const nameValue = nameInput.value.trim();
  if (nameValue === "") {
    handleErrorMessage(nameError, "Please enter your full name");
  } else {
    handleErrorMessage(nameError, "");
  }
}

function validateEmail() {
  const emailValue = emailInput.value.trim();
  if (emailValue === "") {
    handleErrorMessage(emailError, "Please enter your email address");
  } else if (!emailValue.includes("@") || !emailValue.includes(".")) {
    handleErrorMessage(emailError, "Please enter a valid email address containing @ and .");
  } else {
    handleErrorMessage(emailError, "");
  }
}

function validatePassword() {
  const passwordValue = passwordInput.value.trim();
  if (passwordValue === "") {
    handleErrorMessage(passwordError, "Please enter password");
  } else if (passwordValue.length < 8) {
    handleErrorMessage(passwordError, "Password must be atleast 8 characters long");
  } else {
    handleErrorMessage(passwordError, "");
  }
}

//---Password strength checker -----

function checkPasswordStrength() {
  const val = passwordInput.value;

  if (val.length === 0) {
    passwordStrength.textContent = "";
    return;
  }

  const hasNumber = /[0-9]/.test(val);
  const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(val);

  if (val.length >= 8 && hasNumber && hasSpecial) {
    passwordStrength.textContent = "Strength: Strong";
    passwordStrength.style.color = "green";
  } else if (val.length >= 8 && (hasNumber || hasSpecial)) {
    passwordStrength.textContent = "Strength: Medium";
    passwordStrength.style.color = "orange";
  } else {
    passwordStrength.textContent = "Strength: Weak (add numbers & symbols)";
    passwordStrength.style.color = "red";
  }
}


function validatePhone() {
  const phoneValue = phoneInput.value.trim().replaceAll("-", "").replaceAll(" ", "");
  if (phoneValue === "") {
    handleErrorMessage(phoneError, "Please enter your phone number");
  } else if (phoneValue.length !== 11 || !phoneValue.startsWith("03")) {
    handleErrorMessage(phoneError, "Enter a valid 11-digit number starting with 03");
  } else {
    handleErrorMessage(phoneError, "");
  }
}

function validateDob() {
  const dobValue = dobInput.value;
  if (dobValue === "") {
    handleErrorMessage(dobError, "Please select your date of birth");
  } else {
    const birthDate = new Date(dobValue);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }

    if (birthDate > today) {
      handleErrorMessage(dobError, "Date of birth cannot be in the future.");
    } else if (age < 18) {
      handleErrorMessage(dobError, "You must be at least 18 years old.");
    } else {
      handleErrorMessage(dobError, "");
    }
  }
}

function validatePortfolio() {
  const portfolioValue = portfolioInput.value.trim();
  if (portfolioValue === "") {
    handleErrorMessage(portfolioError, "Please enter your portfolio link");
  } else if (!portfolioValue.startsWith("https://")) {
    handleErrorMessage(portfolioError, "Portfolio link must start with https://");
  } else {
    handleErrorMessage(portfolioError, "");
  }
}

function validateSkills() {
  const checkedSkills = document.querySelectorAll('input[name="skills"]:checked');
  if (checkedSkills.length < 2) {
    handleErrorMessage(skillsError, "Please select atleast 2 skills");
  } else {
    handleErrorMessage(skillsError, "");
  }
}
//---Dynamic list of skills-----
function updateSelectedSkillsList() {
  selectedSkillsList.innerHTML = "";

  const checkedSkills = document.querySelectorAll('input[name="skills"]:checked');
  checkedSkills.forEach((checkbox) => {
    const li = document.createElement("li");
    li.textContent = checkbox.value + " ";

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.textContent = "x";

  removeBtn.dataset.skill = checkbox.value;

  li.appendChild(removeBtn);
  selectedSkillsList.appendChild(li);

  })
}

skillInputs.forEach((checkbox) => {
  checkbox.addEventListener("change", () => {
    validateSkills();
    updateSelectedSkillsList();
  })
})

selectedSkillsList.addEventListener("click", (event) => {
  if(event.target.tagName === "BUTTON") {
    const skillName = event.target.dataset.skill;

    const matchingCheckbox = document.querySelector(`input[name="skills"][value="${skillName}"]`);
    if(matchingCheckbox) {
      matchingCheckbox.checked = false;
    }

    updateSelectedSkillsList();
    validateSkills();
  }
})

function validateResume() {
  if (resumeInput.files.length === 0) {
    handleErrorMessage(resumeError, "Please upload your resume");
  } else {
    const file = resumeInput.files[0];
    const allowedTypes = ["application/pdf"];
    if (!allowedTypes.includes(file.type)) {
      handleErrorMessage(resumeError, "Only .pdf file type is allowed");
    } else {
      handleErrorMessage(resumeError, "");
    }
  }
}

function validatePosition() {
  if (positionInput.value === "") {
    handleErrorMessage(positionError, "Please select a position");
  } else {
    handleErrorMessage(positionError, "");
  }
}

function validateMilestone() {
  if (milestoneInput.value === "") {
    handleErrorMessage(milestoneError, "Please select your academic milestone");
  } else {
    handleErrorMessage(milestoneError, "");
  }
}

//---Intro chracters counter & validation-----
const maxChars = 200;

function updateIntroCounter() {
  const currentLength = introInput.value.length;
  introCounter.textContent = `${currentLength} / ${maxChars} characters`;
  
}

function validateIntro() {
    const introValue = introInput.value.trim();
    if (introValue === "") {
      handleErrorMessage(introError, "Please write a short intro");
    } else {
      handleErrorMessage(introError, "");
    }
}

// ---------------- Live Validation (input & blur) ----------------
nameInput.addEventListener("input", validateName);
nameInput.addEventListener("blur", validateName);

emailInput.addEventListener("input", validateEmail);
emailInput.addEventListener("blur", validateEmail);

passwordInput.addEventListener("input", () => {
  validatePassword();
  checkPasswordStrength();
});
passwordInput.addEventListener("blur", validatePassword);

phoneInput.addEventListener("input", validatePhone);
phoneInput.addEventListener("blur", validatePhone);

dobInput.addEventListener("change", validateDob);
dobInput.addEventListener("blur", validateDob);

portfolioInput.addEventListener("input", validatePortfolio);
portfolioInput.addEventListener("blur", validatePortfolio);

resumeInput.addEventListener("change", validateResume);

positionInput.addEventListener("change", validatePosition);
milestoneInput.addEventListener("change", validateMilestone);

introInput.addEventListener("input", () => {
  updateIntroCounter();
  validateIntro();
  });
introInput.addEventListener("blur", validateIntro);

// ---------------- Submit Validation ----------------
function updateSubmitButton() {
  isValid = true;

  validateName();
  validateEmail();
  validatePassword();
  validatePhone();
  validateDob();
  validatePortfolio();
  validateSkills();
  validateResume();
  validatePosition();
  validateMilestone();
  validateIntro();

  submitBtn.disabled = !isValid;
}

form.addEventListener("input", updateSubmitButton);
form.addEventListener("change", updateSubmitButton);
selectedSkillsList.addEventListener("click", updateSubmitButton);

form.addEventListener("submit", (event) => {
  event.preventDefault();
  isValid = true; // Reset to true before checking all fields

  updateSubmitButton();

  if (isValid) {
    modalSummary.textContent = `Submit application for ${nameInput.value.trim()} (${positionInput.value})?`;
    confirmModal.classList.remove("hidden");
  }
});

confirmCancelBtn.addEventListener("click", () => {
  confirmModal.classList.add("hidden");
});

confirmYesBtn.addEventListener("click", () => {
  confirmModal.classList.add("hidden"); // Hide modal
  form.reset();

  successMessage.classList.remove("hidden");
  setTimeout(() => {
    successMessage.classList.add("hidden");
  }, 4000);
});

form.addEventListener("reset", () => {
  // Clear all error spans
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  phoneError.textContent = "";
  dobError.textContent = "";
  portfolioError.textContent = "";
  skillsError.textContent = "";
  resumeError.textContent = "";
  positionError.textContent = "";
  milestoneError.textContent = "";
  introError.textContent = "";

  // Clear password strength, textarea counter, and dynamic skills list
  passwordStrength.textContent = "";
  introCounter.textContent = `0 / ${maxChars} characters`;
  introCounter.style.color = "";
  selectedSkillsList.innerHTML = "";

  // Re-disable the submit button
  submitBtn.disabled = true;
});


