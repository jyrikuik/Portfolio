document.addEventListener("DOMContentLoaded", () => {

  const toggle = document.getElementById("themeToggle");

  if (toggle) {
    if (localStorage.getItem("theme") === "dark") {
      document.body.classList.add("dark");
      toggle.textContent = "Lightmode";
    }

    toggle.addEventListener("click", () => {
      document.body.classList.toggle("dark");

      if (document.body.classList.contains("dark")) {
        toggle.textContent = "Lightmode";
        localStorage.setItem("theme", "dark");
      } else {
        toggle.textContent = "Darkmode";
        localStorage.setItem("theme", "light");
      }
    });
  }

  const typingEl = document.getElementById("typing");

  if (typingEl) {
    const text = "Software Developer";
    let i = 0;

    function typeWriter() {
      if (i < text.length) {
        typingEl.textContent += text.charAt(i);
        i++;
        setTimeout(typeWriter, 60);
      }
    }

    typeWriter();
  }

  document.body.classList.add("fade-in");

  const links = document.querySelectorAll("a");

  links.forEach(link => {
    if (link.href.includes(window.location.origin)) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const href = this.href;

        document.body.classList.remove("fade-in");
        document.body.classList.add("fade-out");

        setTimeout(() => {
          window.location.href = href;
        }, 300);
      });
    }
  });

  const bars = document.querySelectorAll(".fill");

  if (bars.length > 0) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const bar = entry.target;

          setTimeout(() => {
            bar.style.width = bar.dataset.fill;
          }, 100);

          observer.unobserve(bar);
        }
      });
    }, { threshold: 0.5 });

    bars.forEach(bar => {
      bar.style.width = "0";
      observer.observe(bar);
    });
  }

  const reveals = document.querySelectorAll(".reveal");

  if (reveals.length > 0) {
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("active");
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });

    reveals.forEach(el => {
      revealObserver.observe(el);
    });
  }

  const cards = document.querySelectorAll(".card");

  cards.forEach(card => {
    card.addEventListener("mousemove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const rotateX = -(y / rect.height - 0.5) * 10;
      const rotateY = (x / rect.width - 0.5) * 10;

      card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.03)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateX(0) rotateY(0) scale(1)";
    });
  });

  const form = document.querySelector("form");
  const popup = document.getElementById("popup");

  if (form && popup) {
    form.addEventListener("submit", async function(e) {
      e.preventDefault();

      const data = new FormData(form);

      const response = await fetch(form.action, {
        method: "POST",
        body: data,
        headers: { 'Accept': 'application/json' }
      });

      if (response.ok) {
        popup.classList.add("show");
        form.reset();
      } else {
        alert("Something went wrong.");
      }
    });

    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        closePopup();
      }
    });
  }

});

function closePopup() {
  const popup = document.getElementById("popup");
  if (popup) {
    popup.classList.remove("show");
  }
}