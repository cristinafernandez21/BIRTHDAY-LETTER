function showEnvelope() {
  document.getElementById("intro").classList.add("hidden");
  document.getElementById("scene").classList.remove("hidden");
}

function openLetter() {
  const envelope = document.querySelector(".envelope");
  const letter = document.getElementById("letter");

  envelope.classList.add("open");

  setTimeout(() => {
    letter.classList.add("show");
  }, 900);
}
