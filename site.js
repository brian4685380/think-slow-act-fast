const robotGallery = document.querySelector("#hardware");
const robotPicker = robotGallery.querySelector(".robot-picker");
const robotCards = robotGallery.querySelectorAll(".robot-task");

robotPicker.addEventListener("click", (event) => {
  const choice = event.target.closest("button[data-target]");
  if (!choice) return;
  for (const card of robotCards) {
    const active = card.id === choice.dataset.target;
    card.dataset.featured = String(active);
    if (!active) card.querySelector("video").pause();
  }
  for (const button of robotPicker.querySelectorAll("button")) {
    button.setAttribute("aria-pressed", String(button === choice));
  }
});

// Only one physical recording plays at a time when comparing tasks.
robotGallery.addEventListener("play", (event) => {
  for (const video of robotGallery.querySelectorAll("video")) {
    if (video !== event.target) video.pause();
  }
}, true);

const trialSpeedTemplate = document.querySelector("#trial-speed-control");
for (const video of document.querySelectorAll("#trial-videos video")) {
  const caption = video.closest("figure").querySelector("figcaption");
  const control = trialSpeedTemplate.content.cloneNode(true);
  const speed = control.querySelector("select");
  speed.setAttribute("aria-label", caption.querySelector("h4").textContent + " playback speed");
  speed.addEventListener("change", () => {
    video.playbackRate = Number(speed.value);
  });
  video.addEventListener("ratechange", () => {
    speed.value = String(video.playbackRate);
  });
  caption.append(control);
}

const rolloutPicker = document.querySelector(".rollout-picker");
const rolloutTask = rolloutPicker.querySelector("select");
const rollouts = document.querySelectorAll("[data-rollout]");

function showRollout() {
  for (const rollout of rollouts) {
    rollout.hidden = rollout.dataset.rollout !== rolloutTask.value;
    if (rollout.hidden) {
      for (const video of rollout.querySelectorAll("video")) video.pause();
    }
  }
}

rolloutTask.addEventListener("change", showRollout);
showRollout();
rolloutPicker.hidden = false;
robotPicker.hidden = false;
document.documentElement.classList.add("adapted");
