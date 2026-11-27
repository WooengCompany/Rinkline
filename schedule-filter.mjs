const filters = document.querySelector(".schedule-filters");
const status = document.querySelector(".filter-status");
const cards = [...document.querySelectorAll(".hub-schedule-card")].map((card) => ({
  card,
  rows: [...card.querySelectorAll(".schedule-row")],
}));

function readFilters() {
  const parameters = new URLSearchParams(window.location.search);
  for (const select of filters.querySelectorAll("select")) {
    select.value = parameters.get(select.name) ?? "";
    if (select.selectedIndex === -1) select.value = "";
  }
  updateSchedule();
}

function saveFilters() {
  const url = new URL(window.location.href);
  for (const [name, value] of new FormData(filters)) {
    if (value) url.searchParams.set(name, value);
    else url.searchParams.delete(name);
  }
  if (url.href !== window.location.href) history.replaceState(history.state, "", url);
  updateSchedule();
}

function updateSchedule() {
  const day = filters.elements.day.value;
  const region = filters.elements.region.value;
  let teamCount = 0;
  let sessionCount = 0;

  for (const { card, rows } of cards) {
    for (const row of rows) {
      const matches = (!day || row.dataset.day === day) && (!region || row.dataset.region === region);
      row.hidden = !matches;
      sessionCount += Number(matches);
    }

    card.hidden = rows.every((row) => row.hidden);
    teamCount += Number(!card.hidden);
  }

  status.textContent = sessionCount
    ? `${teamCount}개 팀 · ${sessionCount}개 일정`
    : "조건에 맞는 일정이 없어요. 다른 요일이나 지역을 선택해 보세요.";
}

filters.addEventListener("change", saveFilters);
filters.addEventListener("reset", () => requestAnimationFrame(saveFilters));
window.addEventListener("popstate", readFilters);
readFilters();
filters.hidden = false;
