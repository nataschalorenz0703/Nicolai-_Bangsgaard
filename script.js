/*** Drumpad, når toggle er slået til ***/

const toggle = document.querySelector(".toggle-input");
const logo = document.querySelector(".interaktiv-logo");
const openSound = document.querySelector(".toggle-open-sound");
const bd = document.querySelector(".tromme-bd");
const bdLyd = document.querySelector(".lyd-bd");
const s = document.querySelector(".tromme-s");
const sLyd = document.querySelector(".lyd-s");
const hh = document.querySelector(".tromme-hh");
const hhLyd = document.querySelector(".lyd-hh");
const ride = document.querySelector(".tromme-ride");
const rideLyd = document.querySelector(".lyd-ride");
const tom1 = document.querySelector(".tromme-tom1");
const tom1Lyd = document.querySelector(".lyd-tom1");
const tom2 = document.querySelector(".tromme-tom2");
const tom2Lyd = document.querySelector(".lyd-tom2");

if (toggle && logo && openSound && bd && bdLyd && s && sLyd && hh && hhLyd && ride && rideLyd && tom1 && tom1Lyd && tom2 && tom2Lyd) {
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
      bdLyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      bdLyd.play();
    }
  }

  function spilS() {
    if (toggle.checked) {
      sLyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      sLyd.play();
    }
  }

  function spilHh() {
    if (toggle.checked) {
      hhLyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      hhLyd.play();
    }
  }

  function spilRide() {
    if (toggle.checked) {
      rideLyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      rideLyd.play();
    }
  }

  function spilTom1() {
    if (toggle.checked) {
      tom1Lyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      tom1Lyd.play();
    }
  }

  function spilTom2() {
    if (toggle.checked) {
      tom2Lyd.currentTime = 0; // spoler tilbage, så den kan spilles igen med det samme
      tom2Lyd.play();
    }
  }

  toggle.addEventListener("change", skiftToggle);
  bd.addEventListener("mouseenter", spilBd, spilS); /* hover på desktop */
  bd.addEventListener("click", spilBd); /* tryk, også på mobil */
  s.addEventListener("mouseenter", spilS);
  s.addEventListener("click", spilS);
  hh.addEventListener("mouseenter", spilHh);
  hh.addEventListener("click", spilHh);
  ride.addEventListener("mouseenter", spilRide);
  ride.addEventListener("click", spilRide);
  tom1.addEventListener("mouseenter", spilTom1);
  tom1.addEventListener("click", spilTom1);
  tom2.addEventListener("mouseenter", spilTom2);
  tom2.addEventListener("click", spilTom2);
}
