/* Javascript file for use in the home page
Currently sample data has been used since the frontend and backend are not linked together yet */

const TINTS = ["purple", "blue", "clay", "green"];

async function loadHomeData() {
  return {
    user: { name: "Student" },
    units: [{ id: "unit1000", code: "UNIT 1000", name: "Sample Unit" }],
    agenda: [
      {
        id: "s1",
        unitId: "unit1000",
        title: "Topic of session",
        start: "09:00",
        minutes: 45,
      },
    ],
  };
}

async function saveUnit(unit) {
  return unit;
}

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text; // textContent keeps user input safe
  return node;
}

function svgIcon(pathData) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "icon");
  svg.setAttribute("aria-hidden", "true");
  const path = document.createElementNS(ns, "path");
  path.setAttribute("d", pathData);
  svg.appendChild(path);
  return svg;
}

const BOOK_PATH =
  "M12 6.5C10.5 5.3 8.2 4.8 4 5v13c4.2-.2 6.5.3 8 1.5 1.5-1.2 3.8-1.7 8-1.5V5c-4.2-.2-6.5.3-8 1.5zM12 6.5v13";

function initials(name) {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

function formatTime(hhmm) {
  const [h, m] = hhmm.split(":").map(Number);
  const period = h >= 12 ? "PM" : "AM";
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return { time: `${hour12}:${String(m).padStart(2, "0")}`, period };
}

function renderUser(user) {
  document
    .querySelectorAll(".user-name")
    .forEach((n) => (n.textContent = user.name));
  document
    .querySelectorAll(".avatar")
    .forEach((n) => (n.textContent = initials(user.name)));
}

function createUnitCard(unit, index) {
  const card = el("article", "unit-card");
  const icon = el("div", `unit-icon tint-${TINTS[index % TINTS.length]}`);
  icon.appendChild(svgIcon(BOOK_PATH));
  card.appendChild(icon);
  card.appendChild(el("p", "unit-code", unit.code));
  card.appendChild(el("h3", "unit-name", unit.name));
  return card;
}

function renderUnits(units) {
  const grid = document.getElementById("units-grid");
  const form = document.getElementById("add-unit-form");
  grid.querySelectorAll(".unit-card:not(.add-card)").forEach((c) => c.remove());
  units.forEach((unit, i) => grid.insertBefore(createUnitCard(unit, i), form));
  document.getElementById("units-count").textContent = `${units.length} active`;
}

function renderAgenda(agenda, units) {
  const list = document.getElementById("agenda-list");
  list.replaceChildren();
  if (agenda.length === 0) {
    const empty = el("li", "agenda-empty", "No sessions planned for today.");
    list.appendChild(empty);
    return;
  }
  const unitsById = new Map(units.map((u) => [u.id, u]));
  const sorted = [...agenda].sort((a, b) => a.start.localeCompare(b.start));
  sorted.forEach((item) => {
    const unit = unitsById.get(item.unitId);
    const { time, period } = formatTime(item.start);
    const li = el("li", "agenda-item");
    const timeBox = el("div", "agenda-time");
    timeBox.appendChild(el("span", "", time));
    timeBox.appendChild(el("span", "agenda-period", period));
    li.appendChild(timeBox);
    li.appendChild(el("span", "agenda-dot"));
    const body = el("div");
    body.appendChild(el("p", "agenda-title", item.title));
    const code = unit ? `${unit.code} · ` : "";
    body.appendChild(el("p", "agenda-meta", `${code}${item.minutes} min`));
    li.appendChild(body);
    list.appendChild(li);
  });
}

(async function init() {
  const state = await loadHomeData();

  renderUser(state.user);
  renderUnits(state.units);
  renderAgenda(state.agenda, state.units);
  const form = document.getElementById("add-unit-form");
  const input = document.getElementById("add-unit-input");
  input.addEventListener("input", () => input.classList.remove("is-invalid"));
  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const name = input.value.trim();
    if (!name) {
      input.classList.add("is-invalid");
      input.focus();
      return;
    }
    const saved = await saveUnit({
      id: `unit-${Date.now()}`,
      code: "NEW UNIT",
      name,
    });
    state.units.push(saved);
    renderUnits(state.units);
    input.value = "";
  });
})();
