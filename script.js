const steps = document.querySelectorAll(".step");
const progress = document.getElementById("progress");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const modal = document.getElementById("modal");
const closeModal = document.getElementById("closeModal");
let currentStep = 0;

function showStep(n) {
  steps.forEach((step, index) => {
    step.classList.remove("active");
    if (index === n) step.classList.add("active");
  });

  progress.style.width = (n / (steps.length - 1)) * 100 + "%";

  prevBtn.disabled = n === 0;
  nextBtn.style.display = n === steps.length - 1 ? "none" : "inline-block";
}

function nextPrev(n) {
  if (
    n === 1 &&
    !steps[currentStep].querySelector(
      "input:invalid, select:invalid, textarea:invalid"
    )
  ) {
    currentStep += n;
  } else if (n === -1) {
    currentStep += n;
  }

  if (currentStep >= steps.length) return;

  showStep(currentStep);
}

document.getElementById("multiStepForm").addEventListener("submit", (e) => {
  e.preventDefault();
  modal.showModal();
});

closeModal.addEventListener("click", () => {
  modal.close();
});

showStep(currentStep);
