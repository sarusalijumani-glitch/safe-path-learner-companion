const $ = (id) => document.getElementById(id);
const defaults = {focus:"", checks:{seat:false,goal:false,questions:false}, win:"", next:""};
chrome.storage.local.get(defaults, (data) => {
  $("focus").value = data.focus || "";
  document.querySelectorAll("[data-check]").forEach((el) => el.checked = Boolean(data.checks?.[el.dataset.check]));
  $("win").value = data.win || "";
  $("next").value = data.next || "";
});
document.querySelectorAll(".tab").forEach((button) => button.addEventListener("click", () => {
  document.querySelectorAll(".tab,.panel").forEach((el) => el.classList.remove("active"));
  button.classList.add("active");
  $(button.dataset.tab).classList.add("active");
}));
$("savePlan").addEventListener("click", () => {
  const checks = {};
  document.querySelectorAll("[data-check]").forEach((el) => checks[el.dataset.check] = el.checked);
  chrome.storage.local.set({focus:$("focus").value.trim(),checks}, () => $("planStatus").textContent = "Lesson plan saved on this device.");
});
$("saveReflection").addEventListener("click", () => {
  chrome.storage.local.set({win:$("win").value.trim(),next:$("next").value.trim()}, () => $("reflectionStatus").textContent = "Reflection saved on this device.");
});
$("clearData").addEventListener("click", () => {
  chrome.storage.local.clear(() => {
    $("focus").value = ""; $("win").value = ""; $("next").value = "";
    document.querySelectorAll("[data-check]").forEach((el) => el.checked = false);
    $("reflectionStatus").textContent = "Saved notes cleared.";
  });
});