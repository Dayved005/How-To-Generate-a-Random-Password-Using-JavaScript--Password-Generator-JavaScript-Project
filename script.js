const passwordBox = document.getElementById("password");
const length = 12;

const upperCase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowerCase = "abcdefghijklmnopqrstuvwxyz";
const numbers = "0123456789";
const symbols = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

const allChars = upperCase + lowerCase + numbers + symbols;

function createPassword() {
  let password = "";
  password += upperCase[Math.floor(Math.random() * upperCase.length)];
  password += lowerCase[Math.floor(Math.random() * lowerCase.length)];
  password += numbers[Math.floor(Math.random() * numbers.length)];
  password += symbols[Math.floor(Math.random() * symbols.length)];

  while (length > password.length) {
    password += allChars[Math.floor(Math.random() * allChars.length)];
  }

  // Shuffle the password to ensure randomness
  password = password.split('').sort(() => 0.5 - Math.random()).join('');

  passwordBox.value = password;
}

const copyMsg = document.getElementById("copy-msg");

function copyPassword() {
  passwordBox.select();
  passwordBox.setSelectionRange(0, 999);

  navigator.clipboard.writeText(passwordBox.value);

  // Show the copy message
  copyMsg.classList.add("show");

  // Remove the show class after 2 seconds
  setTimeout(() => {
    copyMsg.classList.remove("show");
  }, 2000);
}
