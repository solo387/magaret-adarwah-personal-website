/* Navigation state and back-to-top controls. */
(() => {
  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  root.classList.add("epic");

  const headings = document.querySelectorAll(
    ".approach h2, .coverage-heading h2, .guide-heading h2, .faq-heading h2, .about-copy h2, .moments-copy h2, .contact-copy h2",
  );
  headings.forEach((heading) => heading.classList.add("epic-heading"));

  const toTop = document.createElement("button");
  toTop.type = "button";
  toTop.className = "back-to-top btn btn--secondary";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = '<svg aria-hidden="true" viewBox="0 0 24 24" focusable="false"><path d="M12 19V5M5 12l7-7 7 7" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8"></path></svg>';
  toTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduced.matches ? "auto" : "smooth" });
  });
  document.body.appendChild(toTop);

  let scrollFrame = 0;
  const onScroll = () => {
    if (scrollFrame) return;
    scrollFrame = requestAnimationFrame(() => {
      scrollFrame = 0;
      const y = window.scrollY;
      toTop.classList.toggle("is-visible", y > 900);
    });
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
})();

/* Contact form: build a ready-to-send email (no data leaves the visitor's device) */
(() => {
  const form = document.querySelector("#contact-form");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const phone = String(data.get("phone") || "").trim();
    const body = [
      "Hi Margaret,",
      "",
      "I'd like to request a conversation.",
      "",
      `Name: ${name}`,
      phone ? `Phone: ${phone}` : "",
      `Topic: ${data.get("topic")}`,
      `Best time to reach me: ${data.get("time")}`,
      "",
      "Thank you.",
    ].filter((line, index, all) => line !== "" || all[index - 1] !== "").join("\n");
    const subject = `Conversation request: ${data.get("topic")}`;
    window.location.href = `mailto:margaret@ablazesolutions.net?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
})();
