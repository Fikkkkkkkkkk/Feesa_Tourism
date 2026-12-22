const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");
if (menuButton && navLinks) {
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menuButton.textContent = open ? "×" : "☰";
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open menu");
    menuButton.textContent = "☰";
  }));
}
document.querySelectorAll(".nav-group").forEach(group => {
  const toggle = group.querySelector(".nav-toggle");
  if (!toggle) return;
  toggle.addEventListener("click", () => {
    const open = group.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
  });
});
const tabs = [...document.querySelectorAll("[data-day]")];
if (tabs.length) {
  const showDay = selected => {
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.dataset.day).hidden = !active;
    });
  };
  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => showDay(tab));
    tab.addEventListener("keydown", event => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 :
        event.key === "End" ? tabs.length - 1 :
        (index + (event.key === "ArrowRight" ? 1 : -1) + tabs.length) % tabs.length;
      showDay(tabs[next]);
      tabs[next].focus();
    });
  });
  showDay(tabs[0]);
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
const packageField = document.getElementById("package");
if (packageField) {
  const selectedPackage = new URLSearchParams(location.search).get("package");
  if ([...packageField.options].some(option => option.value === selectedPackage)) {
    packageField.value = selectedPackage;
  }
}
const enquiryForm = document.getElementById("enquiry-form");
if (enquiryForm) {
  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();
    if (!enquiryForm.reportValidity()) return;
    const data = new FormData(enquiryForm);
    const body = [
      "Name: " + data.get("name"),
      "Email: " + data.get("email"),
      "Package: " + (data.get("package") || "Please advise"),
      "Preferred departure: " + (data.get("date") || "Flexible"),
      "",
      "Notes: " + (data.get("message") || "None yet")
    ].join("\n");
    const button = document.getElementById("submit-button");
    const status = document.getElementById("form-status");
    button.disabled = true;
    button.textContent = "Preparing your email…";
    status.textContent = "Opening your email app. Your enquiry has not been sent yet.";
    setTimeout(() => {
      location.href = "mailto:aesthetictravel&tours@gmail.com?subject=" +
        encodeURIComponent("FEESA Penang trip enquiry") + "&body=" + encodeURIComponent(body);
      button.disabled = false;
      button.textContent = "Open email to send";
    }, 300);
  });
}
const detailPanels = document.querySelectorAll(".lodging-card .card-details");
if (detailPanels.length && typeof HTMLDialogElement === "function") {
  const dialog = document.createElement("dialog");
  dialog.className = "detail-dialog";
  dialog.setAttribute("aria-labelledby", "detail-dialog-title");
  dialog.innerHTML =
    '<div class="detail-dialog-media"><img alt=""><div class="detail-dialog-header">' +
    '<span class="status-pill"></span><h2 id="detail-dialog-title"></h2></div></div>' +
    '<button type="button" class="detail-dialog-close" aria-label="Close details">×</button>' +
    '<div class="detail-dialog-body"></div>';
  document.body.appendChild(dialog);
  const img = dialog.querySelector("img");
  const pill = dialog.querySelector(".status-pill");
  const title = dialog.querySelector("h2");
  const body = dialog.querySelector(".detail-dialog-body");
  let opener = null;

  const factIcons = [
    [/dish|menu/i, '<path d="M7 3v8M5 3v4a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1.5-3 4-3 7h3v11"/>'],
    [/price|fee|ticket|cost/i, '<path d="M3 8a2 2 0 0 0 0 4v4h18v-4a2 2 0 0 1 0-4V4H3ZM14 4v16" transform="translate(0 0)"/>'],
    [/hour|days|closed|closure|check-in/i, '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>'],
    [/location|getting there/i, '<path d="M12 21s-7-6.2-7-12a7 7 0 0 1 14 0c0 5.8-7 12-7 12Z"/><circle cx="12" cy="9" r="2.5"/>'],
    [/halal|status/i, '<path d="M12 3 4.5 6v5.5c0 4.5 3.2 8.2 7.5 9.5 4.3-1.3 7.5-5 7.5-9.5V6Z"/><path d="m9 12 2 2 4-4"/>'],
    [/itinerary/i, '<circle cx="6" cy="18" r="2"/><circle cx="18" cy="6" r="2"/><path d="M8 18h6a3 3 0 0 0 0-6h-4a3 3 0 0 1 0-6h6"/>'],
    [/prayer|islamic|muslim|etiquette|dress/i, '<path d="M15.5 4.5a7.5 7.5 0 1 0 4 13.8A8 8 0 0 1 15.5 4.5Z"/><path d="m17.5 8 .6 1.6 1.7.1-1.3 1.1.4 1.7-1.4-.9-1.4.9.4-1.7-1.3-1.1 1.7-.1Z"/>'],
    [/history|background|origin|built|about|introduction/i, '<path d="M4 5a2 2 0 0 1 2-2h13v15H6a2 2 0 0 0-2 2ZM4 20a2 2 0 0 0 2 2h13v-4"/>'],
    [/facilit/i, '<path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/><circle cx="12" cy="12" r="3"/>'],
    [/suitable/i, '<circle cx="9" cy="8" r="3"/><path d="M3 20a6 6 0 0 1 12 0M16 5a3 3 0 0 1 0 6M17 14a6 6 0 0 1 4 6"/>'],
    [/tip|note|good to know|reminder/i, '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9V16h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3Z"/>'],
    [/./, '<path d="m12 3 2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7Z"/>']
  ];
  const factCards = details => {
    const grid = document.createElement("div");
    grid.className = "fact-grid";
    let current = null;
    [...details.childNodes].forEach(node => {
      if (node.nodeName === "H4") {
        current = document.createElement("section");
        current.className = "fact";
        const path = factIcons.find(([test]) => test.test(node.textContent))[1];
        current.innerHTML = '<span class="fact-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + path + "</svg></span>";
        const box = document.createElement("div");
        box.className = "fact-text";
        box.appendChild(node.cloneNode(true));
        current.appendChild(box);
        grid.appendChild(current);
      } else if (current) {
        current.querySelector(".fact-text").appendChild(node.cloneNode(true));
      }
    });
    grid.querySelectorAll(".fact").forEach(fact => {
      const long = fact.querySelector("ul, ol, .facility-icons") || fact.textContent.length > 150;
      fact.classList.toggle("is-wide", Boolean(long));
    });
    const narrow = grid.querySelectorAll(".fact:not(.is-wide)");
    if (narrow.length % 2) narrow[narrow.length - 1].classList.add("is-wide");
    return grid.children.length ? grid : details;
  };

  const openFor = (card, summary) => {
    const cardImg = card.querySelector(".card-media img");
    img.src = cardImg ? cardImg.currentSrc || cardImg.src : "";
    img.alt = cardImg ? cardImg.alt : "";
    img.hidden = !cardImg;
    const cardPill = card.querySelector(".status-pill");
    pill.textContent = cardPill ? cardPill.textContent : "";
    pill.hidden = !cardPill;
    title.textContent = card.querySelector("h3").textContent;
    body.replaceChildren();
    const meta = card.querySelector(".card-meta");
    if (meta) body.appendChild(meta.cloneNode(true));
    const intro = card.querySelector(".card-body > p");
    if (intro) body.appendChild(intro.cloneNode(true)).className = "detail-dialog-intro";
    const facts = card.querySelector(".card-details-body");
    if (facts) body.appendChild(factCards(facts.cloneNode(true)));
    const cta = card.querySelector(".card-cta");
    if (cta) body.appendChild(cta.cloneNode(true)).classList.replace("card-cta", "detail-dialog-cta");
    opener = summary;
    dialog.showModal();
    body.scrollTop = 0;
    dialog.querySelector(".detail-dialog-close").focus();
  };

  detailPanels.forEach(panel => {
    const summary = panel.querySelector("summary");
    summary.setAttribute("aria-haspopup", "dialog");
    summary.addEventListener("click", event => {
      event.preventDefault();
      openFor(panel.closest(".card"), summary);
    });
  });
  dialog.querySelector(".detail-dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("close", () => {
    if (opener) opener.focus();
  });
}
document.addEventListener("contextmenu", event => {
  if (event.target.closest(".protected-img, .chart-open, .zoom-stage")) event.preventDefault();
});
document.addEventListener("dragstart", event => {
  if (event.target.closest(".protected-img, .chart-open, .zoom-stage")) event.preventDefault();
});
const zoomTriggers = document.querySelectorAll("[data-zoom-target]");
if (zoomTriggers.length && typeof HTMLDialogElement === "function") {
  const viewer = document.createElement("dialog");
  viewer.className = "zoom-viewer";
  viewer.setAttribute("aria-labelledby", "zoom-viewer-title");
  viewer.innerHTML =
    '<div class="zoom-toolbar"><h2 id="zoom-viewer-title" class="zoom-title">Organisation chart</h2>' +
    '<div class="zoom-controls">' +
    '<button type="button" data-zoom="out" aria-label="Zoom out">−</button>' +
    '<output class="zoom-level" aria-live="polite">100%</output>' +
    '<button type="button" data-zoom="in" aria-label="Zoom in">+</button>' +
    '<button type="button" data-zoom="reset">Reset</button>' +
    '<button type="button" data-zoom="close" aria-label="Close full screen view">×</button>' +
    '</div></div>' +
    '<div class="zoom-stage" tabindex="0" aria-label="Chart view. Use plus and minus to zoom and arrow keys to move.">' +
    '<img class="protected-img" draggable="false" alt=""></div>' +
    '<p class="zoom-help">Scroll, pinch or use + / − to zoom · drag to move · double-click to zoom in</p>';
  document.body.appendChild(viewer);
  const stage = viewer.querySelector(".zoom-stage");
  const img = stage.querySelector("img");
  const level = viewer.querySelector(".zoom-level");
  const MIN = 1, MAX = 5;
  let scale = 1, x = 0, y = 0, opener = null;
  const pointers = new Map();
  let pinchStart = null;

  const clamp = () => {
    const maxX = Math.max(0, (img.offsetWidth * scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (img.offsetHeight * scale - stage.clientHeight) / 2);
    x = Math.min(maxX, Math.max(-maxX, x));
    y = Math.min(maxY, Math.max(-maxY, y));
  };
  const render = () => {
    clamp();
    img.style.transform = `translate(${x}px, ${y}px) scale(${scale})`;
    level.textContent = Math.round(scale * 100) + "%";
  };
  // Zoom keeping the point (px, py), relative to the stage centre, in place.
  const zoomTo = (next, px = 0, py = 0) => {
    next = Math.min(MAX, Math.max(MIN, next));
    x = px - (px - x) * (next / scale);
    y = py - (py - y) * (next / scale);
    scale = next;
    if (scale === MIN) { x = 0; y = 0; }
    render();
  };
  const fromCentre = event => {
    const r = stage.getBoundingClientRect();
    return [event.clientX - r.left - r.width / 2, event.clientY - r.top - r.height / 2];
  };

  zoomTriggers.forEach(trigger => trigger.addEventListener("click", () => {
    const source = document.getElementById(trigger.dataset.zoomTarget);
    img.src = source.dataset.zoomSrc || source.currentSrc || source.src;
    img.alt = source.alt;
    opener = trigger;
    scale = 1; x = 0; y = 0;
    viewer.showModal();
    render();
    stage.focus();
  }));
  viewer.querySelector(".zoom-controls").addEventListener("click", event => {
    const action = event.target.closest("button")?.dataset.zoom;
    if (action === "in") zoomTo(scale * 1.4);
    if (action === "out") zoomTo(scale / 1.4);
    if (action === "reset") zoomTo(1);
    if (action === "close") viewer.close();
  });
  viewer.addEventListener("close", () => { if (opener) opener.focus(); });
  stage.addEventListener("wheel", event => {
    event.preventDefault();
    zoomTo(scale * Math.exp(-event.deltaY * 0.0015), ...fromCentre(event));
  }, { passive: false });
  stage.addEventListener("dblclick", event => {
    zoomTo(scale < 2 ? 2.5 : 1, ...fromCentre(event));
  });
  stage.addEventListener("pointerdown", event => {
    stage.setPointerCapture(event.pointerId);
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    stage.classList.add("is-dragging");
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = { dist: Math.hypot(a[0] - b[0], a[1] - b[1]), scale };
    }
  });
  stage.addEventListener("pointermove", event => {
    const prev = pointers.get(event.pointerId);
    if (!prev) return;
    pointers.set(event.pointerId, [event.clientX, event.clientY]);
    if (pointers.size === 2 && pinchStart) {
      const [a, b] = [...pointers.values()];
      const r = stage.getBoundingClientRect();
      const mx = (a[0] + b[0]) / 2 - r.left - r.width / 2;
      const my = (a[1] + b[1]) / 2 - r.top - r.height / 2;
      zoomTo(pinchStart.scale * Math.hypot(a[0] - b[0], a[1] - b[1]) / pinchStart.dist, mx, my);
    } else if (pointers.size === 1) {
      x += event.clientX - prev[0];
      y += event.clientY - prev[1];
      render();
    }
  });
  const release = event => {
    pointers.delete(event.pointerId);
    if (pointers.size < 2) pinchStart = null;
    if (!pointers.size) stage.classList.remove("is-dragging");
  };
  stage.addEventListener("pointerup", release);
  stage.addEventListener("pointercancel", release);
  viewer.addEventListener("keydown", event => {
    const step = 60;
    const keys = {
      "+": () => zoomTo(scale * 1.4), "=": () => zoomTo(scale * 1.4),
      "-": () => zoomTo(scale / 1.4), "0": () => zoomTo(1),
      ArrowLeft: () => { x += step; render(); }, ArrowRight: () => { x -= step; render(); },
      ArrowUp: () => { y += step; render(); }, ArrowDown: () => { y -= step; render(); }
    };
    if (keys[event.key] && !event.target.closest("button")) { event.preventDefault(); keys[event.key](); }
  });
  window.addEventListener("resize", () => { if (viewer.open) render(); });
}
const youtubeId = value => {
  const text = (value || "").trim();
  if (/^[\w-]{11}$/.test(text)) return text;
  try {
    const url = new URL(text);
    if (url.hostname.endsWith("youtu.be")) return url.pathname.slice(1, 12);
    if (url.searchParams.get("v")) return url.searchParams.get("v");
    const match = url.pathname.match(/\/(?:embed|shorts|live)\/([\w-]{11})/);
    return match ? match[1] : "";
  } catch {
    return "";
  }
};
const videoButtons = [...document.querySelectorAll("[data-youtube]")].filter(button => {
  const id = youtubeId(button.dataset.youtube);
  if (!/^[\w-]{11}$/.test(id)) return false;
  button.dataset.videoId = id;
  button.dataset.vertical = String(/\/shorts\//.test(button.dataset.youtube));
  button.hidden = false;
  return true;
});
if (videoButtons.length && typeof HTMLDialogElement === "function") {
  const player = document.createElement("dialog");
  player.className = "video-dialog";
  player.setAttribute("aria-label", "Video player");
  player.innerHTML =
    '<button type="button" class="video-dialog-close" aria-label="Close video">×</button>' +
    '<div class="video-frame"></div>';
  document.body.appendChild(player);
  const frame = player.querySelector(".video-frame");
  let opener = null;
  videoButtons.forEach(button => button.addEventListener("click", () => {
    const iframe = document.createElement("iframe");
    // Privacy-enhanced embed; nothing loads from YouTube until the visitor presses play.
    iframe.src = "https://www.youtube-nocookie.com/embed/" + button.dataset.videoId +
      "?autoplay=1&rel=0&playsinline=1";
    iframe.title = button.dataset.videoTitle || "Video";
    iframe.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    iframe.allowFullscreen = true;
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    frame.classList.toggle("is-vertical", button.dataset.vertical === "true");
    frame.replaceChildren(iframe);
    opener = button;
    player.showModal();
  }));
  player.querySelector(".video-dialog-close").addEventListener("click", () => player.close());
  player.addEventListener("click", event => { if (event.target === player) player.close(); });
  player.addEventListener("close", () => {
    frame.replaceChildren(); // stops playback
    if (opener) opener.focus();
  });
}
const photoButtons = [...document.querySelectorAll(".photo-open")];
if (photoButtons.length && typeof HTMLDialogElement === "function") {
  const viewer = document.createElement("dialog");
  viewer.className = "photo-viewer";
  viewer.setAttribute("aria-label", "Photo viewer");
  viewer.innerHTML =
    '<img alt="">' +
    '<button type="button" class="photo-prev" aria-label="Previous photo">‹</button>' +
    '<button type="button" class="photo-next" aria-label="Next photo">›</button>' +
    '<button type="button" class="photo-close" aria-label="Close photo">×</button>';
  document.body.appendChild(viewer);
  const img = viewer.querySelector("img");
  let set = [], index = 0;
  const show = next => {
    index = (next + set.length) % set.length;
    const source = set[index].querySelector("img");
    img.src = source.src;
    img.alt = source.alt;
  };
  photoButtons.forEach(button => button.addEventListener("click", () => {
    set = [...button.closest("ul").querySelectorAll(".photo-open")];
    viewer.querySelectorAll(".photo-prev, .photo-next").forEach(arrow => { arrow.hidden = set.length < 2; });
    show(set.indexOf(button));
    viewer.showModal();
    viewer.querySelector(".photo-close").focus();
  }));
  viewer.querySelector(".photo-prev").addEventListener("click", () => show(index - 1));
  viewer.querySelector(".photo-next").addEventListener("click", () => show(index + 1));
  viewer.querySelector(".photo-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("click", event => { if (event.target === viewer || event.target === img) viewer.close(); });
  viewer.addEventListener("keydown", event => {
    if (event.key === "ArrowLeft") show(index - 1);
    if (event.key === "ArrowRight") show(index + 1);
  });
  viewer.addEventListener("close", () => set[index].focus());
}
document.querySelectorAll(".photo-slider").forEach(slider => {
  const controls = document.createElement("div");
  controls.className = "slider-controls";
  controls.innerHTML =
    '<button type="button" aria-label="Scroll to previous photos">‹</button>' +
    '<button type="button" aria-label="Scroll to more photos">›</button>';
  slider.before(controls);
  const [back, forward] = controls.children;
  const calm = matchMedia("(prefers-reduced-motion: reduce)");
  const move = direction => slider.scrollBy({
    left: direction * slider.clientWidth * 0.8,
    behavior: calm.matches ? "auto" : "smooth"
  });
  const update = () => {
    back.disabled = slider.scrollLeft < 4;
    forward.disabled = slider.scrollLeft + slider.clientWidth > slider.scrollWidth - 4;
  };
  back.addEventListener("click", () => move(-1));
  forward.addEventListener("click", () => move(1));
  slider.addEventListener("scroll", update, { passive: true });
  new ResizeObserver(update).observe(slider);
  update();
});
