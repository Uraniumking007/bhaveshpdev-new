const ownedExpanded = new WeakSet<HTMLElement>();
let toggleBound = false;

function accessibleName(element: HTMLElement) {
  const labelledby = element.getAttribute("aria-labelledby");
  if (labelledby) {
    return labelledby
      .split(/\s+/)
      .map((id) => document.getElementById(id)?.textContent ?? "")
      .join(" ")
      .replace(/\s+/g, " ")
      .trim();
  }

  const ariaLabel = element.getAttribute("aria-label");
  if (ariaLabel) return ariaLabel.replace(/\s+/g, " ").trim();

  const clone = element.cloneNode(true) as HTMLElement;
  clone.querySelectorAll("img").forEach((img) => {
    img.replaceWith(document.createTextNode(img.getAttribute("alt") ?? ""));
  });
  const text = (clone.textContent ?? "").replace(/\s+/g, " ").trim();
  if (text) return text;
  return (element.getAttribute("title") ?? "").replace(/\s+/g, " ").trim();
}

function opensOnActivation(trigger: HTMLElement, hintId: string) {
  return (
    trigger.getAttribute("popovertarget") === hintId ||
    trigger.getAttribute("commandfor") === hintId
  );
}

export function wireHints(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>("[interestfor]").forEach((trigger) => {
    const hintId = trigger.getAttribute("interestfor");
    if (!hintId) return;
    const hint = document.getElementById(hintId);
    if (!hint || hint.getAttribute("popover") !== "hint") return;

    const hintText = (hint.textContent ?? "").replace(/\s+/g, " ").trim();
    const name = accessibleName(trigger);
    if (hintText === name) return;

    if (!hint.getAttribute("role")) hint.setAttribute("role", "tooltip");

    if (!name) {
      if (!trigger.hasAttribute("aria-labelledby")) {
        trigger.setAttribute("aria-labelledby", hintId);
      }
      return;
    }

    if (opensOnActivation(trigger, hintId)) {
      if (!trigger.hasAttribute("aria-expanded")) {
        const open = hint.matches(":popover-open");
        trigger.setAttribute("aria-expanded", open ? "true" : "false");
        ownedExpanded.add(trigger);
      }
      return;
    }

    if (!trigger.hasAttribute("aria-describedby")) {
      trigger.setAttribute("aria-describedby", hintId);
    }
  });
}

export function bindHintToggle() {
  if (toggleBound) return;
  toggleBound = true;
  document.addEventListener(
    "toggle",
    (event) => {
      const hint = event.target;
      if (!(hint instanceof HTMLElement)) return;
      if (hint.getAttribute("popover") !== "hint" || !hint.id) return;
      const open = hint.matches(":popover-open");
      document
        .querySelectorAll<HTMLElement>(`[interestfor="${CSS.escape(hint.id)}"]`)
        .forEach((trigger) => {
          if (!ownedExpanded.has(trigger)) return;
          trigger.setAttribute("aria-expanded", open ? "true" : "false");
        });
    },
    true,
  );
}
