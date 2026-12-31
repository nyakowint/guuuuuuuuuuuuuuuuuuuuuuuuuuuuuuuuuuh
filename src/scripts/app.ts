const dialog = (id: string) => document.querySelector<HTMLDialogElement>(id)!;

document.querySelector("#help")!.addEventListener("click", () => dialog("#instructions").showModal());
document.querySelectorAll<HTMLButtonElement>(".vpm").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector("#selected")!.textContent = button.dataset.name!;
    dialog("#vpm").showModal();
  });
});

const rows = document.querySelectorAll<HTMLDetailsElement>("details[data-package-id]");
document.querySelector<HTMLInputElement>("#searchInput")!.addEventListener("input", event => {
  const query = (event.currentTarget as HTMLInputElement).value.trim().toLowerCase();
  let matches = 0;
  for (const row of rows) {
    const { packageName, packageId } = row.dataset;
    row.hidden = ![packageName, packageId].some(value => value?.toLowerCase().includes(query));
    if (!row.hidden) matches++;
  }
  document.querySelector<HTMLElement>("#empty")!.hidden = matches > 0;
});

document.querySelectorAll<HTMLButtonElement>(".copyButton").forEach(button => {
  const field = button.parentElement!.querySelector("input")!;
  const status = button.querySelector("span")!;
  let reset: number;
  button.addEventListener("click", async () => {
    field.select();
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = "Copied";
    } catch {
      status.textContent = "Copy manually";
    }
    clearTimeout(reset);
    reset = window.setTimeout(() => status.textContent = "Copy", 2500);
  });
});

const dots = document.querySelector<HTMLElement>("#halftone")!;
const motion = matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
window.addEventListener("pointermove", ({ clientX, clientY }) => {
  if (!motion.matches) return;
  dots.style.setProperty("--x", clientX + "px");
  dots.style.setProperty("--y", clientY + "px");
  dots.style.setProperty("--dx", (clientX - innerWidth / 2) * .015 + "px");
  dots.style.setProperty("--dy", (clientY - innerHeight / 2) * .015 + "px");
});
document.documentElement.addEventListener("pointerleave", () => dots.removeAttribute("style"));
motion.addEventListener("change", () => dots.removeAttribute("style"));
