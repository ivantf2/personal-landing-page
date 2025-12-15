// provjera ako je dark mode aktiviran u localStorage
if (localStorage.getItem('darkMode') === 'enabled') {
  document.body.classList.add('dark-mode');
}


// email obfuscation (trazeno u opisu zadatka)
const user = "ivan.pribanic04";
const domain = "gmail.com";

const header = document.getElementById("main-header");
header.addEventListener("click", () => {
  window.location.href = "/"; // vodi na root stranice
});

//dark mode toggle
const darkToggle = document.getElementById("dark-toggle");
darkToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  // spremanje stanja dark mode u localStorage
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem('darkMode', 'enabled');
  } 
  else {
    localStorage.setItem('darkMode', 'disabled');
  }
});


const emailLink = document.getElementById("email-link");
emailLink.href = `mailto:${user}@${domain}`;
emailLink.textContent = `Email`;
