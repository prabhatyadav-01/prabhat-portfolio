const profile = window.portfolio;
function element(tag, text) {
  const item = document.createElement(tag);
  item.textContent = text;
  return item;
}
if (profile.resumeUrl) {
  document.querySelector("#resume-download").href = profile.resumeUrl;
}
const contactLinks = [];
for (const [platform, url] of Object.entries(profile.links)) {
  if (!url) continue;
  const link = element("a", platform);
  link.href = url;
  contactLinks.push(link);
}
if (contactLinks.length) document.querySelector("#contact-links").replaceChildren(...contactLinks);
const navbar = document.querySelector(".glass-nav");
const menuToggle = navbar.querySelector(".menu-toggle");
function closeMenu() {
  if (menuToggle.getAttribute("aria-expanded") === "true") menuToggle.setAttribute("aria-expanded", "false");
}
menuToggle.addEventListener("click", () => {
  const expanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!expanded));
});
window.addEventListener("scroll", closeMenu, { passive: true });
document.addEventListener("pointerdown", event => {
  if (!navbar.contains(event.target)) closeMenu();
}, { capture: true, passive: true });
navbar.addEventListener("click", event => {
  if (event.target.closest("a")) closeMenu();
});
document.addEventListener("focusin", event => {
  if (!navbar.contains(event.target)) closeMenu();
});
navbar.addEventListener("keydown", event => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    closeMenu();
    menuToggle.focus();
  }
});
navbar.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = navbar.getBoundingClientRect();
  navbar.style.setProperty("--shine", (event.clientX - bounds.left) / bounds.width * 100 + "%");
});

const tabGroup = navbar.querySelector("nav");
const sectionTabs = Array.from(tabGroup.querySelectorAll("a"), link => ({
  link,
  section: document.querySelector(link.hash)
}));

function syncGlassTabs() {
  const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const visible = sectionTabs.filter(tab => tab.section.getBoundingClientRect().top <= window.innerHeight * 0.35);
  // At the end of a short viewport range, honor a visible anchor destination.
  const selected = sectionTabs.find(tab => tab.link.hash === location.hash);
  const last = sectionTabs.at(-1);
  const selectedIsVisible = selected && selected.section.getBoundingClientRect().bottom > 0
    && selected.section.getBoundingClientRect().top < window.innerHeight;
  const current = atEnd && selectedIsVisible ? selected : atEnd ? last : visible.at(-1) || sectionTabs[0];
  for (const { link } of sectionTabs) {
    if (link === current.link) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
  tabGroup.style.setProperty("--lens-left", current.link.offsetLeft + "px");
  tabGroup.style.setProperty("--lens-width", current.link.offsetWidth + "px");
}
window.addEventListener("hashchange", syncGlassTabs);
window.addEventListener("scroll", syncGlassTabs, { passive: true });
new ResizeObserver(syncGlassTabs).observe(tabGroup);
syncGlassTabs();

const activityTabs = Array.from(document.querySelectorAll(".activity-tabs [role=tab]"));
function selectActivityTab(selected) {
  for (const tab of activityTabs) {
    const active = tab === selected;
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
}

activityTabs.forEach((tab, index) => {
  tab.addEventListener("click", () => selectActivityTab(tab));
  tab.addEventListener("keydown", event => {
    const last = activityTabs.length - 1;
    const destinations = {
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowRight: index === last ? 0 : index + 1,
      Home: 0,
      End: last
    };
    if (!Object.hasOwn(destinations, event.key)) return;
    event.preventDefault();
    const next = activityTabs[destinations[event.key]];
    selectActivityTab(next);
    next.focus();
  });
});

for (const card of document.querySelectorAll(".project-card[data-preview]")) {
  const image = card.querySelector("img");
  const frames = [image.getAttribute("src"), ...card.dataset.preview.split(" ")];
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  let timer;
  let frame = 0;
  let transition;
  const viewport = document.createElement("span");
  viewport.className = "preview-viewport";
  image.replaceWith(viewport);
  viewport.append(image);
  const slides = frames.map(src => {
    const slide = new Image();
    slide.src = src;
    return slide;
  });
  const incoming = image.cloneNode(false);
  incoming.hidden = true;
  viewport.append(incoming);

  function resetPreview() {
    clearInterval(timer);
    timer = undefined;
    transition?.cancel();
    incoming.hidden = true;
    frame = 0;
    image.setAttribute("src", frames[0]);
  }

  function startPreview() {
    if (timer !== undefined || reducedMotion.matches || document.hidden) return;
    timer = setInterval(() => {
      const next = (frame + 1) % frames.length;
      if (!slides[next].naturalWidth) return;
      frame = next;
      incoming.src = frames[frame];
      incoming.hidden = false;
      transition = incoming.animate([
        { translate: "3% 0", opacity: 0 },
        { translate: "0 0", opacity: 1 }
      ], { duration: 180, easing: "ease-out" });
      transition.onfinish = () => {
        image.src = frames[frame];
        incoming.hidden = true;
      };
    }, 1500);
  }

  card.addEventListener("pointerenter", event => {
    if (event.pointerType !== "touch") startPreview();
  });
  card.addEventListener("pointerleave", resetPreview);
  card.addEventListener("focus", () => {
    if (card.matches(":focus-visible")) startPreview();
  });
  card.addEventListener("blur", resetPreview);
  document.addEventListener("visibilitychange", resetPreview);
  reducedMotion.addEventListener("change", resetPreview);
}
