const paths = {
  win: '<path fill="currentColor" stroke="none" d="M2 2h9.4v9.4H2zm10.6 0H22v9.4h-9.4zM2 12.6h9.4V22H2zm10.6 0H22V22h-9.4z"/>',
  up: "M5 19 19 5M6 5h13v13",
  down: "m6 9 6 6 6-6",
  menu: "M3 6h18M3 12h18M3 18h18",
  x: "M5 5l14 14M5 19 19 5",
  play: '<circle cx="12" cy="12" r="9.5"/><path d="m10 8.5 5.5 3.5-5.5 3.5Z" fill="currentColor" stroke-width="1"/>',
  info: '<circle cx="12" cy="12" r="9.5"/><path d="M12 11v5m0-9v.5"/>',
  expand: "M3 9V3h6M15 3h6v6M3 15v6h6m6 0h6v-6",
  shrink: "M3 9h6V3m6 0v6h6M3 15h6v6m6 0v-6h6",
  building: "M2 21h20M4 21V3h11v18m0-13h5v13M8 7h3m-3 4h3m-3 4h3",
  grid: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  wallet:
    "M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h15v-4m0-8v4m1 0h-5a2 2 0 0 0 0 4h5z",
  calendar: "M3 5h18v16H3zM3 10h18M8 3v4m8-4v4M7 14h2m3 0h2m-7 3h2",
  file: "M5 2h9l5 5v15H5zM14 2v6h5M9 12h6m-6 4h4",
  box: "M3 4h18v5H3zM5 9v12h14V9m-9 4h4",
  pointer: "M4 3 21 10 14 13 11 20zM14 13l7 8",
  reset: "M3 11a9 9 0 1 1 2 7M3 5v6h6",
  right: "M9 5l7 7-7 7",
  arrow: "M3 12h18m-7-7 7 7-7 7",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 1 1 8 0v3M12 14v3",
  check: "M4 12l5 5L20 6",
  search: '<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/>',
};
function icon(k) {
  let d = paths[k];
  return (
    '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (d.startsWith("<") ? d : '<path d="' + d + '"/>') +
    "</svg>"
  );
}
document
  .querySelectorAll("i[data-i]")
  .forEach((i) => (i.outerHTML = icon(i.dataset.i)));

{
  const menu = document.querySelector(".menu"),
    $ = (s) => document.querySelector(s);
  function toggleMenu(on) {
    menu.setAttribute("aria-expanded", on);
    $("#nav").classList.toggle("open", on);
    menu.innerHTML = icon(on ? "x" : "menu");
  }
  menu.onclick = () =>
    toggleMenu(menu.getAttribute("aria-expanded") === "false");
  document
    .querySelectorAll("nav a")
    .forEach((a) => (a.onclick = () => toggleMenu(false)));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && $("#nav").classList.contains("open")) {
      toggleMenu(false);
      menu.focus();
    }
  });
}
