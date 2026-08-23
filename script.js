const items = Array.from(document.querySelectorAll('.story-item'));
const screens = Array.from(document.querySelectorAll('.story-screen'));

function setActiveStory(target) {
  if (!target) return;

  items.forEach((item) => {
    const isMatch = item.dataset.screen === target;
    item.classList.toggle('is-active', isMatch);
  });

  screens.forEach((screen) => {
    const isMatch = screen.dataset.screen === target;
    screen.classList.toggle('is-active', isMatch);
  });
}

items.forEach((item) => {
  item.addEventListener('mouseenter', () => setActiveStory(item.dataset.screen));
  item.addEventListener('focusin', () => setActiveStory(item.dataset.screen));
  item.addEventListener('click', () => setActiveStory(item.dataset.screen));
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = entry.target.dataset.screen;
      setActiveStory(target);
    });
  },
  { threshold: 0.55 }
);

items.forEach((item) => observer.observe(item));
