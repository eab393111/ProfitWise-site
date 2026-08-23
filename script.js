const items = Array.from(document.querySelectorAll('.story-item'));
const screens = Array.from(document.querySelectorAll('.story-screen'));
const label = document.querySelector('#screen-label-text');

const labels = {
  overview: 'Profit tracking',
  orders: 'Orders',
  inventory: 'Inventory',
  reports: 'Reports'
};

function setActiveStory(target) {
  if (!target) return;

  items.forEach((item) => {
    item.classList.toggle('is-active', item.dataset.screen === target);
  });

  screens.forEach((screen) => {
    screen.classList.toggle('is-active', screen.dataset.screen === target);
  });

  if (label) label.textContent = labels[target] || target;
}

items.forEach((item) => {
  item.addEventListener('mouseenter', () => setActiveStory(item.dataset.screen));
  item.addEventListener('focusin', () => setActiveStory(item.dataset.screen));
  item.addEventListener('click', () => setActiveStory(item.dataset.screen));
});

if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

      if (visible) setActiveStory(visible.target.dataset.screen);
    },
    {
      threshold: [0.2, 0.4, 0.6, 0.8],
      rootMargin: '-18% 0px -36% 0px'
    }
  );

  items.forEach((item) => observer.observe(item));
}
