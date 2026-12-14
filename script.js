/*** Drumpad, når toggle er slået til ***/

const toggle = document.querySelector(".toggle-input");
const logo = document.querySelector(".interaktiv-logo");
const openSound = document.querySelector(".toggle-open-sound");
const bd = document.querySelector(".tromme-bd");
const bdLyd = document.querySelector(".lyd-bd");
const s = document.querySelector(".tromme-s");
const sLyd = document.querySelector(".lyd-s");

if (toggle && logo && openSound && bd && bdLyd && s && sLyd) {
  function skiftToggle() {
    if (toggle.checked) {
      logo.dataset.tilstand = "open";
    } else {
      logo.dataset.tilstand = "closed";
    }
  }

  function skiftToggle() {
    if (toggle.checked) {
      logo.dataset.tilstand = "open";
      openSound.currentTime = 0;
      openSound.play();
    } else {
      logo.dataset.tilstand = "closed";
    }
  }

  function spilBd() {
    if (toggle.checked) {
      bdLyd.currentTime = 0; // spol tilbage, så den kan spilles igen med det samme
      bdLyd.play();
    }
  }

  function spilS() {
    if (toggle.checked) {
      sLyd.currentTime = 0; // spol tilbage, så den kan spilles igen med det samme
      sLyd.play();
    }
  }

  toggle.addEventListener("change", skiftToggle);
  bd.addEventListener("mouseenter", spilBd, spilS); /* hover på desktop */
  bd.addEventListener("click", spilBd); /* tryk, også på mobil */
  s.addEventListener("mouseenter", spilS);
  s.addEventListener("click", spilS);
}
