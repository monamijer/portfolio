/* ── Shared marquee strip ────────────────────────────────────── */
export const marquee = () => {
  const items = [
    "Web Development",
    "·",
    "UI Design",
    "·",
    "Angular",
    "·",
    "Node.js",
    "·",
    "Open to Work",
    "·",
    "PHP",
	"·",
      ];
  // Duplicate for seamless loop
  const inner = [...items, ...items]
    .map((t) => `<span${t === "·" ? ' class="accent"' : ""}>${t}</span>`)
    .join("");
  return `
    <div class="marquee-track" aria-hidden="true">
      <div class="marquee-inner">${inner}</div>
    </div>`;
};
