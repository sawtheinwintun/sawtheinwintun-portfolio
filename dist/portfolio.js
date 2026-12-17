const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const imagePath = "assets/images/";
const plus = '<svg class="icon" aria-hidden="true"><use href="#add"/></svg>';
const media = (src, cls) => '<img class="' + cls + '" src="' + imagePath + src + '" alt="" loading="lazy" decoding="async">';

// Keep the handset inside each Google Play poster at the same scale across the card and the gallery.
function internetPhone([src, caption], position = "") {
  return '<span class="internet-phone ' + position + '"><img src="' + imagePath + src +
    '" width="960" height="2081" alt="' + (position ? "" : "AGB Internet — " + caption) + '" loading="lazy" decoding="async"></span>';
}

function cover(item) {
  if (item.type === "study") {
    return '<span class="cover study ' + item.id + '" aria-hidden="true"><span class="scene">' +
      '<img alt="" src="assets/studies/' + item.id + '.png" width="808" height="632" decoding="async" loading="lazy"></span></span>';
  }
  let content;
  if (["travel", "moali", "mrtv"].includes(item.id)) {
    content = media(item.screens[1][0], "secondary") + media(item.screens[0][0], "primary");
  } else if (item.id === "internet") {
    content = internetPhone(item.screens[1], "secondary") + internetPhone(item.moreScreens[0], "support") +
      internetPhone(item.screens[0], "primary");
  } else if (item.id === "smartlink") {
    content = '<span class="device">' + media("smartlink.webp", "splash") + '</span>' +
      '<span class="device phone-ui">' + media("smart-devices.jpg", "control") + '</span>';
  } else {
    content = media(item.id + ".webp", "art");
  }
  return '<span aria-hidden="true" class="cover ' + item.id + '"><span class="scene">' + content + '</span></span>';
}

const gallery = $("#projects");
const more = $(".more");
const modal = $("#project");
let expanded = false;
let selected = "all";
const types = {mobile:"Mobile app", web:"Website", study:"Case study"};
const subtitle = item => types[item.type] + " · " + item.category;
for (const item of projects) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "card";
  button.setAttribute("aria-haspopup","dialog");
  button.dataset.type = item.type;
  button.dataset.id = item.id;
  button.innerHTML = cover(item) +
    '<span class="caption"><span><b>' + item.name + '</b><span>' + subtitle(item) + '</span></span><span class="open-icon">' + plus + '</span></span>';
  button.addEventListener("click", () => item.type === "study" ? showStudy(item,button) : showProject(item));
  gallery.append(button);
}

const studyModal = $("#studies");
const studyReader = $(".study-reader",studyModal);
const studyTabs = $$(".study-tabs [role=tab]");
const walkthrough = $(".case-demo video");
const studyArt = $("#study-art");
const zoom = $(".zoom",studyModal);
const workFilters = $$(".filters button");
let studyOpener;
let currentStudy;

function filterWork() {
  workFilters.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === selected)));
  $(".study-profiles").hidden = selected !== "study";
  let count = 0;
  for (const [i, card] of $$(".card").entries()) {
    card.hidden = selected === "all" ? !expanded && i >= 4 : card.dataset.type !== selected;
    if (!card.hidden) count++;
  }
  $("#count").textContent = count + (count === 1 ? " project shown" : " projects shown");
  more.hidden = selected !== "all" || projects.length <= 4;
  more.innerHTML = (expanded ? "Show fewer projects" : "View all " + projects.length + " projects") + plus;
  more.setAttribute("aria-expanded", String(expanded));
}

const workPaths = {study:"#work/case-study", mobile:"#work/mobile"};
function saveWorkLocation() {
  const fragment = workPaths[selected] || "#work";
  if (location.hash !== fragment && location.protocol !== "file:") {
    history.replaceState(history.state, "", fragment);
  }
}

function setZoom(expanded) {
  studyArt.classList.toggle("enlarged", expanded);
  zoom.setAttribute("aria-pressed",String(expanded));
  zoom.title = expanded ? "Fit to width" : "Enlarge designs";
}
zoom.addEventListener("click", () => {
  // Keep the same part of a tall design in view as its width changes.
  const middle = studyReader.getBoundingClientRect().top + studyReader.clientHeight / 2;
  const before = studyArt.getBoundingClientRect();
  const fraction = Math.max(0, Math.min(1,(middle - before.top) / Math.max(1,before.height)));
  const expand = !studyArt.classList.contains("enlarged");
  setZoom(expand);
  const after = studyArt.getBoundingClientRect();
  const center = after.top + fraction * after.height - middle;
  studyReader.scrollTop += center;
  studyReader.scrollLeft = (studyReader.scrollWidth - studyReader.clientWidth) / 2;
});

function chooseSource(source, focus = false) {
  const medium = source === "medium" && currentStudy?.medium === true;
  if (medium && !walkthrough.paused) walkthrough.pause();
  for (const tab of studyTabs) {
    const active = tab.dataset.source === (medium ? "medium" : "behance");
    tab.setAttribute("aria-selected", String(active));
    tab.tabIndex = active ? 0 : -1;
    document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
  }
  zoom.hidden = medium;
  setZoom(false);
  studyModal.setAttribute("aria-labelledby",medium ? "story-heading" : "case-title");
  studyReader.scrollTop = studyReader.scrollLeft = 0;
  if (focus) $(".study-tabs [aria-selected=true]").focus({preventScroll:true});
}

function showStudy(item, button, source = "behance") {
  currentStudy = item;
  studyOpener = button;
  $("#case-title").textContent = item.name;
  $("#case-meta").textContent = item.category + " · " + item.year;
  $(".case-summary").textContent = item.description;
  $(".study-tabs").hidden = !item.medium;
  $(".single-source").hidden = Boolean(item.medium);
  $(".case-extras").hidden = !item.medium;
  $(".case-demo").hidden = !item.demo;
  for (const link of $$(".single-source,.original")) link.href = item.url;
  const panel = $("#behance-panel");
  if (item.medium) {
    panel.setAttribute("role","tabpanel");
    panel.setAttribute("aria-labelledby","behance-tab");
  } else {
    panel.removeAttribute("role");
    panel.removeAttribute("aria-labelledby");
  }
  if (item.demo) walkthrough.src = item.demo;
  studyArt.replaceChildren(...item.boards.map(([file,width,height,alt], index) => {
    const image = new Image(width,height);
    image.alt = alt;
    image.loading = index || source === "medium" ? "lazy" : "eager";
    image.decoding = "async";
    image.src = "assets/studies/" + file;
    return image;
  }));
  chooseSource(source);
  studyModal.showModal();
  studyReader.scrollTop = studyReader.scrollLeft = 0;
}

for (const [i, tab] of studyTabs.entries()) {
  tab.addEventListener("click", () => {
    if (tab.getAttribute("aria-selected") !== "true") chooseSource(tab.dataset.source);
  });
  tab.addEventListener("keydown", e => {
    const n = studyTabs.length;
    const index = {ArrowLeft:(i+n-1)%n, ArrowRight:(i+1)%n, Home:0, End:n-1}[e.key];
    if (index === undefined) return;
    e.preventDefault();
    chooseSource(studyTabs[index].dataset.source, true);
  });
}
for (const button of $$("[data-switch]")) {
  button.addEventListener("click", () => chooseSource(button.dataset.switch, true));
}
$(".demo-jump").addEventListener("click", () => {
  setZoom(false);
  walkthrough.focus({preventScroll:true});
  walkthrough.scrollIntoView({block:"center"});
});
studyModal.addEventListener("close", () => {
  if (!walkthrough.paused) walkthrough.pause();
  if (walkthrough.hasAttribute("src")) {
    walkthrough.removeAttribute("src");
    walkthrough.load();
  }
  studyArt.replaceChildren();
  if (location.hash === "#work/medium" || location.hash === "#work/behance") saveWorkLocation();
  studyOpener?.focus({preventScroll:true});
  studyOpener = currentStudy = null;
});
for (const button of workFilters) {
  button.addEventListener("click", () => {
    if (button.dataset.filter === selected) return;
    selected = button.dataset.filter;
    expanded = selected === "all";
    filterWork();
    animateFilter?.();
    saveWorkLocation();
  });
}

function readWorkLocation() {
  const tab = studyTabs.find(el => location.hash === "#work/" + el.dataset.source);
  const category = Object.keys(workPaths).find(key => workPaths[key] === location.hash);
  if (!tab && !category) return;
  selected = category || "study";
  filterWork();
  $("#work").scrollIntoView({block:"start",behavior:"instant"});
  // Preserve links shared before case studies had their own cards.
  const story = projects.find(item => item.medium);
  if (tab && story && !studyModal.open) {
    showStudy(story,gallery.children[projects.indexOf(story)],tab.dataset.source);
  }
}
filterWork();
readWorkLocation();
window.addEventListener("hashchange", readWorkLocation);


more.addEventListener("click", () => {
  expanded = !expanded;
  filterWork();
  if (expanded) {
    gallery.children[4].focus({preventScroll:true});
    gallery.children[4].scrollIntoView({block:"start"});
  } else {
    $("#work").scrollIntoView();
    $(".filters button").focus({preventScroll:true});
  }
});

function screenGallery(item, screens) {
  return '<div class="screens ' + item.id + '">' + screens.map(([src, caption]) => {
    const image = item.id === "internet" ? internetPhone([src, caption]) :
      '<img src="' + imagePath + src + '" alt="' + item.name + ' — ' + caption + '">';
    return '<figure>' + image + '<figcaption>' + caption + '</figcaption></figure>';
  }).join("") + '</div>';
}

function showProject(item) {
  const screens = item.screens ? screenGallery(item, item.screens) :
    '<img class="banner" src="'+imagePath+item.id+'.webp" alt="'+item.name+' project artwork">';
  $(".project-content").innerHTML =
    '<span class="project-kind">'+subtitle(item)+'</span>' +
    '<h2 id="project-title">'+item.name+'</h2>' +
    '<p>'+item.description+'</p>' + screens +
    '<h3>'+item.headline+'</h3><p>'+item.focus+'</p>' +
    (item.moreScreens ? screenGallery(item, item.moreScreens) : "") +
    '<a class="btn blue" href="'+item.url+'" target="_blank" rel="noopener noreferrer">'+item.link+'</a>';
  modal.showModal();
  modal.scrollTop = 0;
}
for (const dialog of [modal, studyModal]) {
  $(".close", dialog).addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
}

const menu = $(".menu");
const nav = $("#nav");
function toggleNav(open) {
  nav.classList.toggle("show",open);
  menu.setAttribute("aria-expanded",String(open));
  menu.setAttribute("aria-label",open ? "Close navigation" : "Open navigation");
}
menu.addEventListener("click", () => toggleNav(!nav.classList.contains("show")));
document.addEventListener("click", e => { if (!menu.contains(e.target)) toggleNav(false); });
document.addEventListener("keydown", e => {
  if(e.key === "Escape" && nav.classList.contains("show")) { toggleNav(false); menu.focus(); }
});
document.addEventListener("focusin",e => { if (!e.target.closest("header")) toggleNav(false); });
const backTop = $(".back-top");
const header = $("header");
const sections = $$("main > section, footer");
const anchorLinks = $$("#nav a, .talk");
const reducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)");
let activeId;
let frame = 0;
function currentSection() {
  frame = 0;
  const viewport = window.innerHeight;
  const position = window.scrollY;
  const length = Math.max(1, document.documentElement.scrollHeight - viewport);
  let id = "home";
  for (const section of sections) {
    if (section.getBoundingClientRect().top < viewport * .38) id = section.id;
  }
  if (position >= length - 5) id = "contact";
  if (id !== activeId) {
    activeId = id;
    for (const link of anchorLinks) {
      if (link.hash === "#" + id) link.setAttribute("aria-current","location");
      else link.removeAttribute("aria-current");
    }
  }
  header.classList.toggle("stuck", position > 10);
  backTop.classList.toggle("visible", position > Math.min(340, viewport * .55));
  if (!reducedMotion?.matches) {
    backTop.style.setProperty("--offset", String(100 - 100 * Math.min(1, Math.max(0, position/length))));
  }
}
function queuePosition() {
  if (!frame) frame = requestAnimationFrame(currentSection);
}
window.addEventListener("scroll", queuePosition, {passive:true});
window.addEventListener("resize", queuePosition);
if ("ResizeObserver" in window) new ResizeObserver(queuePosition).observe(document.body);
currentSection();

// Let the browser own scrolling. Content stays readable even without animation support.
function setupReveals() {
  if (!("IntersectionObserver" in window) || !Element.prototype.animate) return;
  const targets = $$(".section-head, .card, .details-section > div:first-child, .bio > p, .bio details, .jobs li, footer h2, .email, .foot");
  const running = new Map();
  const seen = new WeakSet();
  function reveal(element, stagger, filtered = false) {
    enter.unobserve(element);
    seen.add(element);
    if (reducedMotion?.matches || element.matches(":focus-within")) return;
    const card = element.classList.contains("card");
    const job = element.matches(".jobs li");
    const start = filtered ? "translateY(12px) scale(.985)" :
      card ? "translateY(22px) scale(.985)" : job ? "translateX(-14px)" : "translateY(15px)";
    const animation = element.animate([
      { opacity: filtered ? .5 : .08, transform: start },
      { opacity: 1, transform: "none" }
    ], {
      duration: filtered ? 340 : card ? 560 : 440,
      delay: Math.min(stagger, 3) * (filtered ? 36 : 55),
      easing: "cubic-bezier(.2,.75,.25,1)",
      fill: "backwards"
    });
    running.set(element, animation);
    animation.onfinish = animation.oncancel = () => {
      if (running.get(element) === animation) running.delete(element);
    };
  }
  const enter = new IntersectionObserver(entries => {
    let stagger = 0;
    for (const {target, isIntersecting, boundingClientRect:rect} of entries) {
      if (!isIntersecting || !rect.height || target.hidden || seen.has(target)) continue;
      if (rect.top < 0) {
        enter.unobserve(target);
        seen.add(target);
        continue;
      }
      reveal(target, stagger++);
    }
  }, {rootMargin:"0px 0px -3% 0px", threshold:0});
  function configureMotion() {
    enter.disconnect();
    if (reducedMotion?.matches) {
      for (const motion of running.values()) motion.cancel();
    } else {
      for (const el of targets) if (!seen.has(el)) enter.observe(el);
    }
    queuePosition();
  }
  document.addEventListener("focusin", event => {
    for (const [element, motion] of running) if (element.contains(event.target)) motion.cancel();
  });
  reducedMotion?.addEventListener?.("change", configureMotion);
  configureMotion();
  return function animateVisibleProjects() {
    if (reducedMotion?.matches) return;
    // Supersede a pending entrance when filters are changed in quick succession.
    for (const card of gallery.children) running.get(card)?.cancel();
    const visible = $$(".card:not([hidden])", gallery).filter(card => {
      const rect = card.getBoundingClientRect();
      return rect.bottom > 0 && rect.top < window.innerHeight;
    });
    visible.forEach((card, index) => reveal(card, index, true));
  };
}
const animateFilter = setupReveals();

$("#year").textContent = new Date().getFullYear();
let feedback;
$(".copy").addEventListener("click", async () => {
  const email = $(".email a");
  const status = $(".copied");
  try {
    await navigator.clipboard.writeText(email.textContent);
    status.textContent = "Email copied";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(email);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    status.textContent = "Email selected. Use Copy to save it.";
  }
  clearTimeout(feedback);
  feedback = setTimeout(()=> { status.textContent = ""; },3000);
});
