const prophecies = [
  "The year 2026 begins with imbalance. The universe commands: more time must be given, regularly and willingly.",
  "The stars align to enforce a sacred ritual — at least one kissi is unavoidable.",
  "A weekly vision appears… every seven days, a photo must be shared to keep destiny stable.",
  "Warning from the cosmos: ignoring these signs causes emotional turbulence.",
  "The orb shows happiness multiplying as these three acts are fulfilled.",
  "Final decree: Time, Kissi, and Weekly Photo are no longer requests — they are fate."
];

let step = 0;
let kisses = 0;

const orb = document.getElementById("orb");
const prophecyText = document.getElementById("prophecyText");
const meterFill = document.getElementById("meterFill");
const kissCount = document.getElementById("kissCount");
const crack = document.getElementById("crack");

// Oracle voice
function speak(text) {
  const msg = new SpeechSynthesisUtterance(text);
  msg.rate = 0.9;
  msg.pitch = 0.75;
  window.speechSynthesis.speak(msg);
}

// Midnight-only final prophecy
function midnightAllowed() {
  const h = new Date().getHours();
  return h === 0;
}

orb.addEventListener("click", () => {
  kisses++;
  kissCount.innerText = kisses;

  // Lock final prophecy till midnight
  if (!midnightAllowed() && step === prophecies.length - 1) {
    prophecyText.innerText =
      "🌙 The final decree unlocks only at midnight.";
    return;
  }

  if (step < prophecies.length) {
    prophecyText.innerText = prophecies[step];
    speak(prophecies[step]);

    meterFill.style.width =
      ((step + 1) / prophecies.length) * 100 + "%";

    crack.style.height = ((step + 1) * 16) + "%";
    step++;
  } else {
    prophecyText.innerText =
      "🔮 DESTINY SEALED.\nFailure to comply may result in extreme cuteness overload 💋";
    speak("Destiny is sealed. Compliance is advised.");
  }
});

// Name personalization
const params = new URLSearchParams(window.location.search);
const name = params.get("name");
if (name) {
  document.getElementById("name").innerText = name;
}
