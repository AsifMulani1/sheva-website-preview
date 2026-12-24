// Page behaviour: reveal on scroll, nav colour, early-access form.

function watchReveals() {
  const seen = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("is-in");
      seen.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  document.querySelectorAll(".reveal").forEach((el) => seen.observe(el));
}

// Nav turns light only while a light section sits under it.
function watchNav() {
  const nav = document.querySelector("[data-nav]");
  const dark = [...document.querySelectorAll("[data-dark]")];
  const update = () => {
    const y = nav.offsetHeight / 2;
    const overDark = dark.some((el) => {
      const r = el.getBoundingClientRect();
      return r.top <= y && r.bottom >= y;
    });
    nav.classList.toggle("is-light", !overDark);
  };
  addEventListener("scroll", update, { passive: true });
  update();
}

// Not wired to a mailing list yet: confirms locally only.
function watchNotify() {
  const form = document.querySelector("[data-notify]");
  const msg = document.querySelector("[data-notify-msg]");
  if (!form) return;
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const ok = form.email.checkValidity();
    msg.textContent = ok ? "You're on the list." : "That email doesn't look right.";
    if (ok) form.reset();
  });
}

watchReveals();
watchNav();
watchNotify();
