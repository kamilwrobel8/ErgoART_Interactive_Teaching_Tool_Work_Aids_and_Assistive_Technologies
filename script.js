// script.js

let currentVariantId = null;
let selectedTechIds = new Set();

document.addEventListener("DOMContentLoaded", () => {
  initScenarioSelect();
  initCategorySelect();
  attachEventHandlers();
  const firstScenarioId = getAllScenarioIds()[0];
  changeScenario(firstScenarioId);
});

function attachEventHandlers() {
  document
    .getElementById("scenario-select")
    .addEventListener("change", (e) => {
      const scenarioId = e.target.value;
      changeScenario(scenarioId);
    });

  document
    .getElementById("random-variant-btn")
    .addEventListener("click", () => {
      randomiseVariant();
    });

  document
    .getElementById("reset-selection-btn")
    .addEventListener("click", () => {
      selectedTechIds.clear();
      renderSelectedList();
      clearFeedback();
    });

  document
    .getElementById("check-solution-btn")
    .addEventListener("click", () => {
      evaluateSolution();
    });

  document
    .getElementById("category-select")
    .addEventListener("change", () => {
      renderTechnologyList();
    });

  document
    .getElementById("back-to-scenarios-btn")
    .addEventListener("click", () => {
      const scenarioSelect = document.getElementById("scenario-select");
      scenarioSelect.selectedIndex = 0;
      changeScenario(scenarioSelect.value);
    });
}

// ===== Scenario handling =====

function getAllScenarioIds() {
  const ids = [];
  const byScenario = groupVariantsByScenario();
  Object.keys(byScenario)
    .sort((a, b) => Number(a) - Number(b))
    .forEach((scenarioId) => {
      ids.push(scenarioId);
    });
  return ids;
}

function groupVariantsByScenario() {
  const map = {};
  SCENARIO_VARIANTS.forEach((variant) => {
    const sid = String(variant.scenarioId);
    if (!map[sid]) {
      map[sid] = [];
    }
    map[sid].push(variant);
  });
  return map;
}

function initScenarioSelect() {
  const select = document.getElementById("scenario-select");
  select.innerHTML = "";
  const grouped = groupVariantsByScenario();
  const scenarioIds = Object.keys(grouped).sort((a, b) => Number(a) - Number(b));

  scenarioIds.forEach((sid) => {
    const variants = grouped[sid];
    const title = variants[0].scenarioTitle;
    const option = document.createElement("option");
    option.value = sid;
    option.textContent = `${sid}. ${title}`;
    select.appendChild(option);
  });
}

function changeScenario(scenarioId) {
  const grouped = groupVariantsByScenario();
  const variants = grouped[String(scenarioId)];
  if (!variants || variants.length === 0) return;

  const variant = variants[0];
  currentVariantId = variant.id;

  selectedTechIds.clear();
  renderScenario(variant);
  renderTechnologyList();
  renderSelectedList();
  clearFeedback();
}

function randomiseVariant() {
  const select = document.getElementById("scenario-select");
  const scenarioId = select.value;
  const grouped = groupVariantsByScenario();
  const variants = grouped[String(scenarioId)];
  if (!variants || variants.length === 0) return;

  const randomIndex = Math.floor(Math.random() * variants.length);
  const variant = variants[randomIndex];
  currentVariantId = variant.id;

  selectedTechIds.clear();
  renderScenario(variant);
  renderSelectedList();
  clearFeedback();
}

function getCurrentVariant() {
  return SCENARIO_VARIANTS.find((v) => v.id === currentVariantId) || null;
}

function renderScenario(variant) {
  const label = document.getElementById("current-variant-label");
  label.textContent = `${variant.scenarioTitle} – ${variant.variantLabel}`;

  const desc = document.getElementById("scenario-description");
  desc.textContent = variant.description;
}

// ===== Technology catalogue =====

function initCategorySelect() {
  const select = document.getElementById("category-select");
  select.innerHTML = "";

  const categories = Array.from(
    new Set(TECHNOLOGIES.map((t) => t.category))
  ).sort();

  categories.forEach((cat) => {
    const option = document.createElement("option");
    option.value = cat;
    option.textContent = cat;
    select.appendChild(option);
  });
}

function renderTechnologyList() {
  const list = document.getElementById("technology-list");
  list.innerHTML = "";

  const categorySelect = document.getElementById("category-select");
  const selectedCategory = categorySelect.value;

  const filtered = TECHNOLOGIES.filter(
    (t) => !selectedCategory || t.category === selectedCategory
  );

  filtered.forEach((tech) => {
    const item = document.createElement("div");
    item.className = "tech-item";

    const header = document.createElement("div");
    header.className = "tech-header";

    const nameSpan = document.createElement("span");
    nameSpan.className = "tech-name";
    nameSpan.textContent = tech.name;

    const buttonsDiv = document.createElement("div");
    buttonsDiv.className = "tech-buttons";

    const selectBtn = document.createElement("button");
    selectBtn.type = "button";
    selectBtn.className = "secondary";
    selectBtn.textContent = selectedTechIds.has(tech.id)
      ? "Deselect"
      : "Select";
    selectBtn.addEventListener("click", () => {
      toggleTechnologySelection(tech.id);
    });

    const descrBtn = document.createElement("button");
    descrBtn.type = "button";
    descrBtn.textContent = "Show description";
    descrBtn.addEventListener("click", () => {
      showTechnologyDescription(tech);
    });

    buttonsDiv.appendChild(selectBtn);
    buttonsDiv.appendChild(descrBtn);

    header.appendChild(nameSpan);
    header.appendChild(buttonsDiv);

    item.appendChild(header);
    list.appendChild(item);
  });
}

function toggleTechnologySelection(techId) {
  if (selectedTechIds.has(techId)) {
    selectedTechIds.delete(techId);
  } else {
    selectedTechIds.add(techId);
  }
  renderTechnologyList();
  renderSelectedList();
  clearFeedback();
}

function showTechnologyDescription(tech) {
  const text = `${tech.name}\n\n${tech.description}`;
  alert(text);
}

// ===== Selected list =====

function renderSelectedList() {
  const list = document.getElementById("selected-list");
  list.innerHTML = "";

  const selectedArray = TECHNOLOGIES.filter((t) =>
    selectedTechIds.has(t.id)
  );

  if (selectedArray.length === 0) {
    const empty = document.createElement("li");
    empty.textContent = "No technologies selected.";
    empty.className = "selected-item";
    list.appendChild(empty);
    return;
  }

  selectedArray.forEach((tech) => {
    const li = document.createElement("li");
    li.className = "selected-item";

    const span = document.createElement("span");
    span.textContent = tech.name;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "secondary";
    btn.textContent = "Remove";
    btn.addEventListener("click", () => {
      selectedTechIds.delete(tech.id);
      renderSelectedList();
      renderTechnologyList();
      clearFeedback();
    });

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });
}

// ===== Evaluation logic (CORE / SECONDARY / INCORRECT) =====

function evaluateSolution() {
  const variant = getCurrentVariant();
  if (!variant) return;

  const coreSet = new Set(variant.coreTechIds || []);
  const secondarySet = new Set(variant.secondaryTechIds || []);
  const selectedSet = new Set(selectedTechIds);

  const incorrectSelected = [];
  const coreSelected = [];
  const secondarySelected = [];

  selectedSet.forEach((tid) => {
    if (coreSet.has(tid)) {
      coreSelected.push(tid);
    } else if (secondarySet.has(tid)) {
      secondarySelected.push(tid);
    } else {
      incorrectSelected.push(tid);
    }
  });

  const allTechIds = TECHNOLOGIES.map((t) => t.id);
  const incorrectUniverse = allTechIds.filter(
    (tid) => !coreSet.has(tid) && !secondarySet.has(tid)
  );

  const coreTotal = coreSet.size;
  const secondaryTotal = secondarySet.size;
  const incorrectTotal = incorrectUniverse.length;

  const coreCorrect = coreSelected.length;
  const secondaryCorrect = secondarySelected.length;
  const incorrectCount = incorrectSelected.length;

  let status = "";
  let title = "";
  let message = "";

  if (incorrectCount > 0) {
    status = "incorrect";
    title = "Incorrect";
    message =
      "Your solution includes technologies that do not address the main problems described in this scenario. Please try again, focusing on the worker's functional difficulties and the purpose of each technology.";
  } else if (secondaryCorrect === 0) {
    status = "full";
    title = "Fully correct";
    message =
      "You have selected only key technologies for this case. Your solution is fully adequate for the worker’s needs in this scenario.";
  } else {
    status = "partial";
    title = "Partially correct";
    message =
      "You have selected key technologies together with some additional, partially relevant solutions. The overall solution is correct, but contains elements that are not strictly necessary.";
  }

  renderFeedback({
    status,
    title,
    message,
    coreCorrect,
    coreTotal,
    secondaryCorrect,
    secondaryTotal,
    incorrectCount,
    incorrectTotal
  });
}

function clearFeedback() {
  const fb = document.getElementById("feedback");
  fb.innerHTML = "";
}

function renderFeedback(data) {
  const {
    status,
    title,
    message,
    coreCorrect,
    coreTotal,
    secondaryCorrect,
    secondaryTotal,
    incorrectCount,
    incorrectTotal
  } = data;

  const fb = document.getElementById("feedback");
  fb.innerHTML = "";
  fb.className = "feedback";

  if (status === "incorrect") {
    fb.classList.add("feedback-incorrect");
  } else if (status === "partial") {
    fb.classList.add("feedback-partial");
  } else if (status === "full") {
    fb.classList.add("feedback-full");
  }

  const titleEl = document.createElement("div");
  titleEl.className = "feedback-title";
  titleEl.textContent = title;

  const msgEl = document.createElement("div");
  msgEl.textContent = message;

  const summaryEl = document.createElement("div");
  summaryEl.className = "feedback-summary";
  summaryEl.innerHTML = `
    CORE: ${coreCorrect} / ${coreTotal}<br/>
    SECONDARY: ${secondaryCorrect} / ${secondaryTotal}<br/>
    INCORRECT: ${incorrectCount} / ${incorrectTotal}
  `;

  fb.appendChild(titleEl);
  fb.appendChild(msgEl);
  fb.appendChild(summaryEl);
}