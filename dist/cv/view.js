const views = document.querySelector(".views");
const buttons = [...views.querySelectorAll("button")];
function selectView(active) {
  for (const button of buttons) {
    const section = document.getElementById(button.getAttribute("aria-controls"));
    section.hidden = button !== active;
    button.setAttribute("aria-pressed", String(button === active));
  }
}
for (const button of buttons) {
  button.addEventListener("click", () => {
    if (button.getAttribute("aria-pressed") === "true") return;
    selectView(button);
    window.scrollTo(0, 0);
  });
}
selectView(buttons[window.matchMedia("(min-width: 740px)").matches ? 0 : 1]);
views.hidden = false;
