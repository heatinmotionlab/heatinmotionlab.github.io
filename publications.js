const english = document.documentElement.lang === "en";
const filters = document.querySelector("#filters");
const papers = [...document.querySelectorAll(".paper")];
const status = document.querySelector("#result-count");
const query = filters.elements.namedItem("q");
const year = filters.elements.namedItem("year");
const theme = filters.elements.namedItem("theme");

function updateResults() {
  const keyword = query.value.trim().toLowerCase();
  let count = 0;
  for (const paper of papers) {
    const matchesKeyword = paper.textContent.toLowerCase().includes(keyword);
    const matchesYear = !year?.value || paper.dataset.year === year.value;
    const matchesTheme = !theme?.value || (paper.dataset.themes ?? paper.dataset.theme).split(" ").includes(theme.value);
    paper.hidden = !(matchesKeyword && matchesYear && matchesTheme);
    if (!paper.hidden) count += 1;
  }
  status.textContent = english ? (count ? "Showing " + count + " of " + papers.length + " papers" : "No matching papers.") : count ? `显示 ${count} / ${papers.length} 篇论文` : "没有符合条件的论文。";
}

const initialTheme = new URLSearchParams(location.search).get("theme");
if ([...(theme?.options ?? [])].some(option => option.value === initialTheme)) {
  theme.value = initialTheme;
}
filters.addEventListener("input", updateResults);
filters.addEventListener("submit", event => {
  event.preventDefault();
  updateResults();
});
filters.hidden = false;
updateResults();
