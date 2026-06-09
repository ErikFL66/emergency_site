const html = document.querySelector("html");
const btn = document.querySelector(".toggle-btn");
const morebtn = document.querySelector(".more-btn");
const morebtn2 = document.querySelector(".more-btn-2");
const morebtn3 = document.querySelector(".more-btn-3");

function toggleTheme() {
  html.classList.toggle("light");
  if (btn.textContent == "Light-mode") {
    btn.textContent = "Dark-mode";
  } else {
    btn.textContent = "Light-mode";
  }
}

btn.addEventListener("click", toggleTheme);

morebtn.addEventListener("mouseover", btnshift);

function btnshift() {
  morebtn.classList.add("more-btn-hover");
  morebtn.addEventListener("mouseout", btnshiftback);
  function btnshiftback() {
    morebtn.classList.remove("more-btn-hover");
  }
}

morebtn2.addEventListener("mouseover", btnshift2);

function btnshift2() {
  morebtn2.classList.add("more-btn-hover");
  morebtn2.addEventListener("mouseout", btnshiftback);
  function btnshiftback() {
    morebtn2.classList.remove("more-btn-hover");
  }
}

morebtn3.addEventListener("mouseover", btnshift3);

function btnshift3() {
  console.log(btnshift3);
  morebtn3.classList.add("more-btn-hover");
  morebtn3.addEventListener("mouseout", btnshiftback);
  function btnshiftback() {
    morebtn3.classList.remove("more-btn-hover");
  }
}

// signupbtn.addEventListener("mouseover", signupshift);

// function signupshift() {
//   console.log(signupshift);
//   signupbtn.classList.add("more-btn-hover");
//   signupbtn.addEventListener("mouseout", btnshiftback);
//   function btnshiftback() {
//     signupbtn.classList.remove("more-btn-hover");
//   }
// }

// document.addEventListener("mouseover", function (event) {
//   if (event.target.classList.contains("more-btn")) {
//     morebtn.classList.add("more-btn-hover");
//   } else {
//     morebtn.classList.remove("more-btn-hover");
//   }
// });
