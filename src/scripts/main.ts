// ---------- Tema claro/escuro ----------
const root = document.documentElement;
document.getElementById("theme-toggle")?.addEventListener("click", () => {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    /* localStorage pode estar bloqueado; o tema só não persiste. */
  }
});

// ---------- Menu mobile ----------
const menuBtn = document.getElementById("menu-toggle");
const menu = document.getElementById("menu");

function setMenu(open: boolean) {
  menu?.classList.toggle("open", open);
  menuBtn?.setAttribute("aria-expanded", String(open));
  menuBtn?.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
}

menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
menu?.addEventListener("click", (e) => {
  if ((e.target as HTMLElement).closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// ---------- Efeito de digitação ----------
const typed = document.getElementById("typed");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

if (typed && !reduceMotion) {
  const words: string[] = JSON.parse(typed.dataset.words ?? "[]");
  let wordIndex = 0;
  let charIndex = words[0]?.length ?? 0;
  let deleting = true; // começa apagando a primeira palavra já exibida

  const tick = () => {
    const word = words[wordIndex];
    charIndex += deleting ? -1 : 1;
    typed.textContent = word.slice(0, charIndex);

    let delay = deleting ? 40 : 80;
    if (!deleting && charIndex === word.length) {
      deleting = true;
      delay = 1800; // pausa com a palavra completa
    } else if (deleting && charIndex === 0) {
      deleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  };
  setTimeout(tick, 2200);
}
