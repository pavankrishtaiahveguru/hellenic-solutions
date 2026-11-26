const NAVBAR_OFFSET = 100;

export function scrollToSection(id) {
  const target = document.getElementById(id);

  if (!target) return;

  const targetPosition =
    target.getBoundingClientRect().top + window.scrollY - NAVBAR_OFFSET;

  window.scrollTo({
    top: targetPosition,
    behavior: "smooth",
  });

  window.history.replaceState(
    window.history.state,
    "",
    `${window.location.pathname}${window.location.search}#${id}`,
  );
}

export function handleSectionLinkClick(event, href) {
  if (!href?.startsWith("#")) return;

  const id = href.slice(1);

  if (!document.getElementById(id)) return;

  event.preventDefault();
  scrollToSection(id);
}
