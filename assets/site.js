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
