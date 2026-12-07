function openTargetRole() {
  const id = location.hash.slice(1);
  const role = document.getElementById(id);
  if (role instanceof HTMLDetailsElement) role.open = true;
}

openTargetRole();
window.addEventListener("hashchange", openTargetRole);
