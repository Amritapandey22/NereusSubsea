// Shared by inner pages (Our Purpose, service pages): page.css, and the hero title split into characters for the
// rise-in animation (words kept together so lines never break mid-word).
import "./page.css";

export function splitChars(title) {
  const text = title.textContent.trim().replace(/\s+/g, " ");
  title.setAttribute("aria-label", text);
  const chars = [];
  title.replaceChildren(
    ...text.split(" ").flatMap((word, i) => {
      const w = document.createElement("span");
      w.style.display = "inline-block";
      w.setAttribute("aria-hidden", "true");
      [...word].forEach((c) => {
        const s = document.createElement("span");
        s.className = "ch";
        s.textContent = c;
        chars.push(s);
        w.append(s);
      });
      return i ? [" ", w] : [w];
    }),
  );
  return chars;
}
