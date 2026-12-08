// Interactive "Sunset Road Trip" timeline for the About page

document.addEventListener("DOMContentLoaded", () => {
  const stops = [
    {
      position: "12%",
      badge: "Stop 01 · Athletics",
      title: "Competitive Swimming & Olympiads",
      description:
        "Before starting university, I competed as a professional swimmer and won swimming olympiads. Daily pool sessions taught me how to stay disciplined, manage pressure during races, and keep working toward long-term goals.",
      takeaway: "Key takeaway: Consistency and calm focus under pressure"
    },
    {
      position: "37%",
      badge: "Stop 02 · Strategy",
      title: "3rd Category in Chess",
      description:
        "Alongside swimming, I played competitive chess and earned an official 3rd category rank. Playing tournament games trained me to think several moves ahead, spot patterns early, and stay patient when solving tough problems.",
      takeaway: "Key takeaway: Strategic planning and analytical patience"
    },
    {
      position: "63%",
      badge: "Stop 03 · University",
      title: "ADA University — Electrical & Electronics Engineering",
      description:
        "I am currently in my first year studying Electrical and Electronics Engineering at ADA University, building my academic foundation and working on hands-on course projects like this portfolio.",
      takeaway: "Key takeaway: Structured engineering mindset"
    },
    {
      position: "88%",
      badge: "Stop 04 · Off-Screen",
      title: "Cooking in My Free Time",
      description:
        "Outside of university and sports, I enjoy cooking. Preparing dishes from scratch is a practical, hands-on way for me to relax, experiment with flavors, and pay attention to timing.",
      takeaway: "Key takeaway: Creativity, timing, and attention to detail"
    }
  ];

  const buttons = document.querySelectorAll(".checkpoint-btn");
  const car = document.getElementById("cruiser-car");
  const badgeEl = document.getElementById("stop-badge");
  const titleEl = document.getElementById("stop-title");
  const descEl = document.getElementById("stop-description");
  const takeawayEl = document.getElementById("stop-takeaway");
  const prevBtn = document.getElementById("prev-stop");
  const nextBtn = document.getElementById("next-stop");

  if (!buttons.length || !car) return;

  let currentIndex = 0;

  function selectStop(index) {
    currentIndex = (index + stops.length) % stops.length;
    const stop = stops[currentIndex];

    // Move the car along the sunset highway
    car.style.left = stop.position;

    // Update dashboard text
    badgeEl.textContent = stop.badge;
    titleEl.textContent = stop.title;
    descEl.textContent = stop.description;
    takeawayEl.textContent = stop.takeaway;

    // Highlight active checkpoint button
    buttons.forEach((btn, idx) => {
      const isActive = idx === currentIndex;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.dataset.index);
      selectStop(idx);
    });
  });

  if (prevBtn) {
    prevBtn.addEventListener("click", () => selectStop(currentIndex - 1));
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => selectStop(currentIndex + 1));
  }
});