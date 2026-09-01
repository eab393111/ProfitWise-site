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
    item.setAttribute('aria-pressed', item.dataset.screen === target ? 'true' : 'false');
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
  item.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setActiveStory(item.dataset.screen);
    }
  });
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

const calculator = document.querySelector('#profit-calculator');

if (calculator) {
  const sellingPriceInput = calculator.querySelector('#calc-selling-price');
  const productCostInput = calculator.querySelector('#calc-product-cost');
  const unitsInput = calculator.querySelector('#calc-units');
  const expensesInput = calculator.querySelector('#calc-expenses');
  const vatEnabledInput = calculator.querySelector('#calc-vat-enabled');
  const vatRateInput = calculator.querySelector('#calc-vat-rate');
  const unitsOutput = document.querySelector('#calc-units-value');
  const vatRateWrap = document.querySelector('#calc-vat-rate-wrap');
  const vatMetric = document.querySelector('#calc-vat-metric');
  const netCard = document.querySelector('#calc-net-card');
  const marginBar = document.querySelector('#calc-margin-bar');

  const resultNodes = {
    revenue: document.querySelector('#calc-revenue'),
    cogs: document.querySelector('#calc-cogs'),
    grossProfit: document.querySelector('#calc-gross-profit'),
    netProfit: document.querySelector('#calc-net-profit'),
    margin: document.querySelector('#calc-margin'),
    breakEven: document.querySelector('#calc-break-even'),
    vatCollected: document.querySelector('#calc-vat-collected'),
    insight: document.querySelector('#calc-insight')
  };

  const numberFormatter = new Intl.NumberFormat(undefined, {
    minimumFractionDigits: 3,
    maximumFractionDigits: 3
  });

  const integerFormatter = new Intl.NumberFormat(undefined, {
    maximumFractionDigits: 0
  });

  function readNumber(input) {
    const value = Number(input.value);
    return Number.isFinite(value) ? value : 0;
  }

  function formatMoney(value) {
    const safeValue = Number.isFinite(value) ? value : 0;
    return `BHD ${numberFormatter.format(Object.is(safeValue, -0) ? 0 : safeValue)}`;
  }

  function updateCalculator() {
    const sellingPrice = readNumber(sellingPriceInput);
    const productCost = readNumber(productCostInput);
    const units = Math.max(1, Math.min(1000, Math.round(readNumber(unitsInput) || 1)));
    const businessExpenses = readNumber(expensesInput);
    const vatEnabled = vatEnabledInput.checked;
    const vatRate = Math.max(0, readNumber(vatRateInput));

    const revenue = sellingPrice * units;
    const costOfGoods = productCost * units;
    const grossProfit = revenue - costOfGoods;
    const netProfit = grossProfit - businessExpenses;
    const margin = revenue !== 0 ? (netProfit / revenue) * 100 : 0;
    const contribution = sellingPrice - productCost;
    const breakEven = contribution > 0
      ? Math.max(0, Math.ceil(businessExpenses / contribution))
      : null;
    const vatCollected = vatEnabled && vatRate >= 0
      ? revenue - (revenue / (1 + vatRate / 100))
      : 0;

    unitsOutput.value = integerFormatter.format(units);
    resultNodes.revenue.textContent = formatMoney(revenue);
    resultNodes.cogs.textContent = formatMoney(costOfGoods);
    resultNodes.grossProfit.textContent = formatMoney(grossProfit);
    resultNodes.netProfit.textContent = formatMoney(netProfit);
    resultNodes.margin.textContent = `${Number.isFinite(margin) ? margin.toFixed(1) : '0.0'}%`;
    resultNodes.breakEven.textContent = breakEven === null ? '—' : integerFormatter.format(breakEven);
    resultNodes.vatCollected.textContent = formatMoney(vatCollected);

    vatRateWrap.hidden = !vatEnabled;
    vatMetric.hidden = !vatEnabled;
    netCard.classList.toggle('is-negative', netProfit < 0);
    marginBar.style.width = `${Math.max(0, Math.min(100, Number.isFinite(margin) ? margin : 0))}%`;

    if (netProfit < 0) {
      resultNodes.insight.textContent = 'At these numbers, expenses exceed your gross profit.';
    } else if (margin < 20) {
      resultNodes.insight.textContent = 'Your margin is tight. Small pricing or cost changes could make a meaningful difference.';
    } else {
      resultNodes.insight.textContent = `Healthy margin — your estimated net margin is ${margin.toFixed(1)}%.`;
    }
  }

  calculator.addEventListener('input', updateCalculator);
  calculator.addEventListener('change', updateCalculator);
  updateCalculator();
}
