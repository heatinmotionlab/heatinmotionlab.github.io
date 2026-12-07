const filter = document.querySelector("#member-topic");
const members = [...document.querySelectorAll(".member-grid > li")];
const status = document.querySelector("#member-count");
filter.addEventListener("change", () => {
  let count = 0;
  for (const member of members) {
    member.hidden = Boolean(filter.value) && !member.dataset.topics.split(" ").includes(filter.value);
    if (!member.hidden) count += 1;
  }
  status.textContent = document.documentElement.lang === "en" ? "Showing " + count + " members" : "显示 " + count + " 位成员";
});
filter.closest("label").hidden = false;
