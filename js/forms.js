const form = document.querySelector("form");
const signupbtn = document.querySelector(".signup-btn");

const questOutput = document.querySelector(".quest_output");

const locOutput = document.querySelector(".loc_output");

const emailOutput = document.querySelector(".email_output");
const firstOutput = document.querySelector(".first_output");

const lastOutput = document.querySelector(".last_output");

function cancelPopup(event) {
  event.preventDefault();
  form.querySelector(":user-invalid").focus();
}

form.addEventListener("invalid", cancelPopup, true);

signupbtn.addEventListener("mouseover", signupshift);

function signupshift() {
  console.log(signupshift);
  signupbtn.classList.add("signup-btn-hover");
  signupbtn.addEventListener("mouseout", btnshiftback);
  function btnshiftback() {
    signupbtn.classList.remove("signup-btn-hover");
  }
}

form.addEventListener("submit", handleSubmit);

function handleSubmit(event) {
  // 1. forhindr standardopførslen
  event.preventDefault();
  const formData = new FormData(form);
  questOutput.textContent = formData.get("comment");
  locOutput.textContent = formData.get("location");
  emailOutput.textContent = formData.get("email");
  firstOutput.textContent = formData.get("first_name");
  lastOutput.textContent = formData.get("last_name");

  // 2. nustil formular
  form.reset();
}
