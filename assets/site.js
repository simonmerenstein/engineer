(function () {
  const buttons = document.querySelectorAll("[data-lightbox]");
  if (!buttons.length) return;

  const overlay = document.createElement("div");
  overlay.className = "lightbox";
  overlay.innerHTML = `
    <button type="button" aria-label="Close image">Close</button>
    <figure>
      <img alt="">
      <figcaption></figcaption>
    </figure>
  `;
  document.body.appendChild(overlay);

  const image = overlay.querySelector("img");
  const caption = overlay.querySelector("figcaption");
  const close = overlay.querySelector("button");

  function open(button) {
    const source = button.getAttribute("data-lightbox");
    const text = button.getAttribute("data-caption") || "";
    image.src = source;
    image.alt = text;
    caption.textContent = text;
    overlay.classList.add("is-open");
    close.focus();
  }

  function hide() {
    overlay.classList.remove("is-open");
    image.removeAttribute("src");
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => open(button));
  });

  close.addEventListener("click", hide);
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) hide();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) hide();
  });
})();


(function () {
  const emailButtons = document.querySelectorAll("[data-copy-email]");
  if (!emailButtons.length) return;

  function legacyCopy(email) {
    const input = document.createElement("textarea");
    input.value = email;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.appendChild(input);
    input.select();
    const copied = document.execCommand("copy");
    input.remove();
    return copied;
  }

  async function copyEmail(button) {
    const email = button.getAttribute("data-copy-email");
    const originalLabel = button.textContent;
    let copied = false;

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        copied = true;
      } catch (error) {
        copied = false;
      }
    }

    if (!copied) {
      copied = legacyCopy(email);
    }

    button.textContent = copied ? "Email copied" : email;
    button.classList.toggle("is-copied", copied);
    window.setTimeout(() => {
      button.textContent = originalLabel;
      button.classList.remove("is-copied");
    }, copied ? 2200 : 4000);
  }

  emailButtons.forEach((button) => {
    button.addEventListener("click", () => copyEmail(button));
  });
})();
