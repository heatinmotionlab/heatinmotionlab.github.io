const journey = document.querySelector(".journey");
const stops = [...journey.querySelectorAll("details")];
const dots = [...journey.querySelectorAll("circle")];
const progress = [0, 38, 44, 49, 55, 67, 100];

stops.forEach((stop, index) => {
  stop.addEventListener("toggle", () => {
    if (!stop.open) return;
    journey.style.setProperty("--route-progress", progress[index]);
    dots.forEach((dot, position) => dot.classList.toggle("current", position === index));
  });
});
