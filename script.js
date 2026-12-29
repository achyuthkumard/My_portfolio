document.addEventListener("DOMContentLoaded", () => {
  // 1. Animated typing effect

  const typingElement = document.getElementById("typing-text");

  const roles = [
    "Software Developer",
    "Data Analyst",
    "AI/ML Enthusiast",
    "Generative AI Developer",
  ];

  let roleIndex = 0;
  let characterIndex = 0;
  let deleting = false;

  function typeEffect() {
    if (!typingElement) return;

    const currentRole = roles[roleIndex];

    typingElement.textContent = currentRole.substring(0, characterIndex);

    if (!deleting) {
      characterIndex++;

      if (characterIndex > currentRole.length) {
        deleting = true;
        setTimeout(typeEffect, 1300);
        return;
      }
    } else {
      characterIndex--;

      if (characterIndex < 0) {
        characterIndex = 0;
        deleting = false;
        roleIndex = (roleIndex + 1) % roles.length;
      }
    }

    setTimeout(typeEffect, deleting ? 45 : 90);
  }

  typeEffect();

  // 2. Floating particles

  const particleContainer = document.getElementById("particles");

  if (particleContainer) {
    for (let i = 0; i < 35; i++) {
      const particle = document.createElement("span");

      particle.className = "particle";

      particle.style.left = Math.random() * 100 + "%";

      particle.style.animationDuration = Math.random() * 12 + 8 + "s";

      particle.style.animationDelay = Math.random() * 12 + "s";

      particleContainer.appendChild(particle);
    }
  }

  // 3. Mouse-following glow

  const cursorGlow = document.querySelector(".cursor-glow");

  if (cursorGlow && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("mousemove", (event) => {
      cursorGlow.style.left = event.clientX + "px";
      cursorGlow.style.top = event.clientY + "px";
    });
  }

  // 4. Scroll reveal animation

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
    }
  );

  document
    .querySelectorAll(".section, .skill-card, .project-card")
    .forEach((element) => {
      element.classList.add("reveal");

      observer.observe(element);
    });

  // 5. Project card 3D tilt

  document.querySelectorAll(".project-card").forEach((card) => {
    card.addEventListener("mousemove", (event) => {
      if (!window.matchMedia("(pointer: fine)").matches) return;

      const rect = card.getBoundingClientRect();

      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;

      const rotateX = (y / rect.height - 0.5) * -8;
      const rotateY = (x / rect.width - 0.5) * 8;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    });

    card.addEventListener("mouseleave", () => {
      card.style.transform = "";
    });
  });

  // 6. Dynamic footer year

  const footer = document.querySelector("footer");

  if (footer) {
    footer.innerHTML = `© ${new Date().getFullYear()} Achyuth Kumar. Built with HTML, CSS & JavaScript.`;
  }

  // Role-specific resume dropdown

  const resumeToggle = document.getElementById("resumeToggle");
  const resumeMenu = document.getElementById("resumeMenu");

  if (resumeToggle && resumeMenu) {
    resumeToggle.addEventListener("click", (event) => {
      event.stopPropagation();
      resumeMenu.classList.toggle("active");
    });

    document.addEventListener("click", (event) => {
      if (
        !resumeMenu.contains(event.target) &&
        !resumeToggle.contains(event.target)
      ) {
        resumeMenu.classList.remove("active");
      }
    });

    resumeMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        resumeMenu.classList.remove("active");
      });
    });
  }
});
