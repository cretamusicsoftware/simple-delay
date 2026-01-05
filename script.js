// Audio context
let ctx;
let source;

// Delay nodes
let delay;
let feedbackGain;

// Wet / Dry mix
let wetGain;
let dryGain;

// UI
const toggleBtn = document.getElementById("toggle");
const audio = document.getElementById("player");

// Sliders
const time = document.getElementById("time");
const feedback = document.getElementById("feedback");
const mix = document.getElementById("mix");

toggleBtn.onclick = () => {
  if (!ctx) {
    startAudio();
    toggleBtn.textContent = "Delay On";
  }
};

// Setup audio graph
function startAudio() {
  ctx = new AudioContext();

  source = ctx.createMediaElementSource(audio);

  delay = ctx.createDelay(2.0);
  feedbackGain = ctx.createGain();

  wetGain = ctx.createGain();
  dryGain = ctx.createGain();

  // Feedback loop
  delay.connect(feedbackGain);
  feedbackGain.connect(delay);

  // Routing
  source.connect(dryGain);
  source.connect(delay);

  delay.connect(wetGain);

  dryGain.connect(ctx.destination);
  wetGain.connect(ctx.destination);

  // Initial values
  delay.delayTime.value = time.value;
  feedbackGain.gain.value = feedback.value;
  wetGain.gain.value = mix.value;
  dryGain.gain.value = 1 - mix.value;
}

// Update delay time
time.oninput = () => {
  if (delay) delay.delayTime.value = time.value;
};

// Update feedback
feedback.oninput = () => {
  if (feedbackGain) feedbackGain.gain.value = feedback.value;
};

// Update wet/dry mix
mix.oninput = () => {
  if (wetGain && dryGain) {
    wetGain.gain.value = mix.value;
    dryGain.gain.value = 1 - mix.value;
  }
};
