const story = document.querySelector(".story-copy");
const tabs = document.createElement("div");
tabs.className = "story-tabs";
tabs.setAttribute("role", "tablist");
tabs.setAttribute("aria-label", "Project details");
const headings = [...story.querySelectorAll("h2")];
const buttons = [];
function selectTab(selected) {
  buttons.forEach((button, index) => {
    const active = index === selected;
    button.setAttribute("aria-selected", String(active));
    button.tabIndex = active ? 0 : -1;
    document.getElementById(button.getAttribute("aria-controls")).hidden = !active;
  });
}
headings.forEach((heading, index) => {
  const button = document.createElement("button");
  const panel = document.createElement("section");
  button.textContent = heading.textContent;
  button.id = "tab-" + index;
  panel.id = "panel-" + index;
  button.setAttribute("role", "tab");
  button.setAttribute("aria-controls", panel.id);
  panel.setAttribute("role", "tabpanel");
  panel.setAttribute("aria-labelledby", button.id);
  panel.tabIndex = 0;
  heading.before(panel);
  while (heading.nextElementSibling && heading.nextElementSibling.tagName !== "H2") {
    panel.append(heading.nextElementSibling);
  }
  heading.remove();
  button.onclick = () => selectTab(index);
  button.onkeydown = event => {
    const last = headings.length - 1;
    const next = {ArrowRight: (index + 1) % headings.length, ArrowLeft: (index + last) % headings.length, Home: 0, End: last}[event.key];
    if (next === undefined) return;
    event.preventDefault();
    selectTab(next);
    buttons[next].focus();
  };
  buttons.push(button);
  tabs.append(button);
});
story.prepend(tabs);
selectTab(0);
