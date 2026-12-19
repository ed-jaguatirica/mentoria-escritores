(function () {
  "use strict";

  window.toggleFaq = function (btn) {
    var item = btn.parentElement;
    var isOpen = item.classList.contains("open");
    document.querySelectorAll(".faq-item").forEach(function (i) {
      i.classList.remove("open");
    });
    if (!isOpen) item.classList.add("open");
  };

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
  );

  document.querySelectorAll(".reveal").forEach(function (el, i) {
    el.style.transitionDelay = (i % 4) * 0.08 + "s";
    observer.observe(el);
  });

  document.querySelectorAll('a[href*="pay.hotmart.com"]').forEach(function (a) {
    a.addEventListener("click", function () {
      if (typeof window.bxTrack === "function") {
        window.bxTrack("begin_checkout", {
          currency: "BRL",
          item_name: a.getAttribute("data-plan") || a.textContent.trim()
        });
      }
    });
  });

  var modal = document.getElementById("exit-modal");
  if (!modal) return;

  var desktop = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (!desktop) return;

  function shown() {
    try {
      return sessionStorage.getItem("bx_exit_shown") === "1";
    } catch (e) {
      return false;
    }
  }

  function markShown() {
    try {
      sessionStorage.setItem("bx_exit_shown", "1");
    } catch (e) {
      /* ignore */
    }
  }

  function openModal() {
    if (shown()) return;
    modal.hidden = false;
    modal.removeAttribute("hidden");
    document.body.style.overflow = "hidden";
    markShown();
    if (typeof window.bxTrack === "function") {
      window.bxTrack("exit_intent_open", { location: "landing" });
    }
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }

  document.addEventListener("mouseout", function (e) {
    if (e.clientY > 12) return;
    if (e.relatedTarget) return;
    openModal();
  });

  modal.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeModal();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && !modal.hidden) closeModal();
  });
})();
