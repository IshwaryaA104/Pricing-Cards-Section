// Plan data: edit here to change the cards.
const plans = [
  {
    key: "free",
    band: "For one person",
    name: "FREE PLAN",
    monthly: 0,
    tagline: "Everything you need to get started",
    featuresTitle: "Features you'll get",
    features: ["1 project", "2 GB storage", "Basic templates", "Community support"],
    cta: "Get Started"
  },
  {
    key: "pro",
    band: "For small teams · Most popular",
    name: "PRO PLAN",
    monthly: 599,
    popular: true,
    tagline: "Best for freelancers and startups",
    featuresTitle: "Everything in Free, plus",
    features: ["20 projects", "100 GB storage", "Custom domain", "Priority email support", "Basic analytics"],
    cta: "Start Free Trial"
  },
  {
    key: "team",
    band: "For your team",
    name: "TEAM PLAN",
    monthly: 1499,
    tagline: "Built for growing companies",
    featuresTitle: "Everything in Pro, plus",
    features: ["Unlimited projects", "1 TB storage", "Advanced analytics", "Team roles and access", "24/7 chat support"],
    cta: "Start Free Trial"
  }
];

const YEARLY_DISCOUNT = 0.2;

const TICK = '<span class="tick"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></span>';

const grid = document.getElementById("grid");
const switchBtn = document.getElementById("billing");
const toast = document.getElementById("toast");

let yearly = false;
let toastTimer;

// Escape text before inserting it into HTML
function escapeHTML(str) {
  return str.replace(/[&<>"]/g, (c) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;"
  }[c]));
}

const inr = (n) => n.toLocaleString("en-IN");

function getPrice(plan) {
  return yearly ? Math.round(plan.monthly * (1 - YEARLY_DISCOUNT)) : plan.monthly;
}

function billingText(plan, price) {
  if (plan.monthly === 0) return "Free forever";
  return yearly ? "Billed ₹" + inr(price * 12) + " per year" : "Billed monthly";
}

function cardTemplate(plan, i) {
  const price = getPrice(plan);
  return `
    <article class="card card--${plan.key} ${plan.popular ? "popular" : ""}" aria-labelledby="plan-${i}">
      <div class="card__band">${escapeHTML(plan.band)}</div>
      <div class="card__body">
        <h2 class="card__name" id="plan-${i}">${escapeHTML(plan.name)}</h2>
        <div class="price">
          <span class="cur">₹</span>
          <span class="amount">${inr(price)}</span>
          <span class="per">/Month</span>
        </div>
        <p class="tagline">${escapeHTML(plan.tagline)}</p>
        <p class="billed">${billingText(plan, price)}</p>
        <p class="features-title">${escapeHTML(plan.featuresTitle)}</p>
        <ul class="features">
          ${plan.features.map((f) => `<li>${TICK}<span>${escapeHTML(f)}</span></li>`).join("")}
        </ul>
        <button class="btn" data-plan="${i}">${escapeHTML(plan.cta)}</button>
      </div>
    </article>`;
}

function render() {
  grid.innerHTML = plans.map(cardTemplate).join("");
}

function setBilling(isYearly) {
  yearly = isYearly;
  switchBtn.setAttribute("aria-checked", String(yearly));
  document.querySelector('[data-label="monthly"]').classList.toggle("active", !yearly);
  document.querySelector('[data-label="yearly"]').classList.toggle("active", yearly);
  render();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2500);
}

// Events
switchBtn.addEventListener("click", () => setBilling(!yearly));

grid.addEventListener("click", (e) => {
  const btn = e.target.closest(".btn");
  if (!btn) return;
  const plan = plans[btn.dataset.plan];
  showToast(plan.name + " selected (" + (yearly ? "annual" : "monthly") + " billing)");
});

render();