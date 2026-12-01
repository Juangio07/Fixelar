"use strict";
document.addEventListener("DOMContentLoaded", () => {
  if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  const canvas = document.querySelector("#techCanvas");
  const context = canvas?.getContext("2d");
  if (canvas && context && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const particles = [];
    const resizeCanvas = () => { const ratio = Math.min(window.devicePixelRatio || 1, 2); canvas.width = window.innerWidth * ratio; canvas.height = window.innerHeight * ratio; canvas.style.width = `${window.innerWidth}px`; canvas.style.height = `${window.innerHeight}px`; context.setTransform(ratio, 0, 0, ratio, 0, 0); };
    const createParticles = () => { particles.length = 0; const total = Math.min(52, Math.max(24, Math.floor(window.innerWidth / 28))); for (let index = 0; index < total; index += 1) particles.push({ x: Math.random() * window.innerWidth, y: Math.random() * window.innerHeight, vx: (Math.random() - .5) * .16, vy: (Math.random() - .5) * .16, size: Math.random() * 1.5 + .5 }); };
    let frame = 0;
    const drawParticles = () => { if (document.hidden) return; frame += 1; context.clearRect(0, 0, window.innerWidth, window.innerHeight); particles.forEach((particle, index) => { particle.x += particle.vx; particle.y += particle.vy; if (particle.x < -10 || particle.x > window.innerWidth + 10) particle.vx *= -1; if (particle.y < -10 || particle.y > window.innerHeight + 10) particle.vy *= -1; context.fillStyle = "rgba(98,236,30,.48)"; context.beginPath(); context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2); context.fill(); if (frame % 2) return; for (let otherIndex = index + 1; otherIndex < particles.length; otherIndex += 1) { const other = particles[otherIndex]; const distance = Math.hypot(particle.x - other.x, particle.y - other.y); if (distance < 115) { context.strokeStyle = `rgba(98,236,30,${.12 * (1 - distance / 115)})`; context.lineWidth = .6; context.beginPath(); context.moveTo(particle.x, particle.y); context.lineTo(other.x, other.y); context.stroke(); } } }); requestAnimationFrame(drawParticles); };
    resizeCanvas(); createParticles(); drawParticles(); window.addEventListener("resize", () => { resizeCanvas(); createParticles(); }, { passive: true }); document.addEventListener("visibilitychange", () => { if (!document.hidden) drawParticles(); }, { passive: true });
  }
  const root = document.documentElement;
  const themeToggle = document.querySelector("#themeToggle");
  const themeLogos = document.querySelectorAll(".theme-logo");
  const applyTheme = (theme) => {
    const light = theme === "light";
    root.dataset.theme = light ? "light" : "dark";
    themeLogos.forEach((logo) => { logo.src = light ? "../../../Assets/Logos/ImagotipoOscuro.png" : "../../../Assets/Logos/ImagotipoClaro.png"; });
    if (themeToggle) { themeToggle.innerHTML = `<i class="fa-solid ${light ? "fa-moon" : "fa-sun"}" aria-hidden="true"></i>`; themeToggle.setAttribute("aria-label", light ? "Activar modo oscuro" : "Activar modo claro"); themeToggle.title = light ? "Activar modo oscuro" : "Activar modo claro"; }
  };
  applyTheme(localStorage.getItem("fixelar-theme") || "dark");
  themeToggle?.addEventListener("click", () => { const next = root.dataset.theme === "light" ? "dark" : "light"; localStorage.setItem("fixelar-theme", next); applyTheme(next); });

  const app = window.FIXELAR_APP;
  const reviewStorageKey = "fixelar-reviews-v1";
  const reviewModal = document.querySelector("#reviewModal");
  if (reviewModal && reviewModal.parentElement !== document.body) document.body.append(reviewModal);
  const reviewForm = document.querySelector("#reviewForm");
  const reviewsList = document.querySelector("#reviewsList");
  const reviewFloatButton = document.querySelector("#reviewFloatButton");
  let reviewsCarousel = null;
  let reviewPrev = null;
  let reviewNext = null;
  let reviewTrack = null;
  let reviewMoving = false;
  let reviewAutoTimer = null;
  if (reviewsList) {
    reviewsCarousel = document.createElement("div");
    reviewsCarousel.className = "reviews-carousel";
    reviewPrev = document.createElement("button");
    reviewPrev.className = "reviews-carousel-button";
    reviewPrev.type = "button";
    reviewPrev.setAttribute("aria-label", "Reseña anterior");
    reviewPrev.innerHTML = '<i class="fa-solid fa-arrow-left" aria-hidden="true"></i>';
    reviewNext = document.createElement("button");
    reviewNext.className = "reviews-carousel-button";
    reviewNext.type = "button";
    reviewNext.setAttribute("aria-label", "Siguiente reseña");
    reviewNext.innerHTML = '<i class="fa-solid fa-arrow-right" aria-hidden="true"></i>';
    reviewsList.parentElement.insertBefore(reviewsCarousel, reviewsList);
    reviewsCarousel.append(reviewPrev, reviewsList, reviewNext);
  }
  reviewFloatButton && document.querySelector("#reviewsTitle")?.parentElement?.append(reviewFloatButton);
  const closeReviewModal = () => { if (reviewModal) reviewModal.hidden = true; document.body.classList.remove("modal-open"); };
  reviewModal?.querySelectorAll("[data-close-review]").forEach((element) => element.addEventListener("click", closeReviewModal));
  const readReviews = () => { try { const stored = JSON.parse(localStorage.getItem(reviewStorageKey) || "[]"); return Array.isArray(stored) ? stored : []; } catch { return []; } };
  const ensureReviewTrack = () => { if (!reviewsList) return null; let track = reviewsList.querySelector(".reviews-track"); if (!track) { track = document.createElement("div"); track.className = "reviews-track"; while (reviewsList.firstChild) track.append(reviewsList.firstChild); reviewsList.append(track); } return track; };
  let reviewPosition = 0;
  let reviewTotal = 0;
  let reviewStep = 0;
  let reviewMoveTimer = null;
  const measureReviewStep = () => { const card = reviewTrack?.querySelector(".review-card"); if (!card) return 0; const gap = Number.parseFloat(window.getComputedStyle(reviewTrack).gap) || 14; return card.getBoundingClientRect().width + gap; };
  const setReviewPosition = (animate) => { if (!reviewTrack || !reviewStep) return; reviewTrack.style.transition = animate ? "" : "none"; reviewTrack.style.transform = `translate3d(-${reviewPosition * reviewStep}px, 0, 0)`; };
  const prepareReviewTrack = () => {
    reviewTrack = ensureReviewTrack();
    if (!reviewTrack) return;
    const cards = [...reviewTrack.querySelectorAll(".review-card:not(.is-clone)")];
    reviewTotal = cards.length;
    reviewPosition = 0;
    if (!reviewTotal) { reviewStep = 0; reviewTrack.style.transition = "none"; reviewTrack.style.transform = "translate3d(0, 0, 0)"; return; }
    if (reviewTotal <= 4) {
      reviewTrack.replaceChildren(...cards);
      reviewStep = measureReviewStep();
      setReviewPosition(false);
      requestAnimationFrame(() => { if (reviewTrack) reviewTrack.style.transition = ""; });
      return;
    }
    const clones = cards.map((card) => card.cloneNode(true));
    const allCards = [...clones, ...cards, ...cards.map((card) => card.cloneNode(true))];
    allCards.forEach((card, index) => { if (index < reviewTotal || index >= reviewTotal * 2) { card.classList.add("is-clone"); card.setAttribute("aria-hidden", "true"); } });
    reviewTrack.replaceChildren(...allCards);
    reviewStep = measureReviewStep();
    reviewPosition = reviewTotal;
    setReviewPosition(false);
    requestAnimationFrame(() => { if (reviewTrack) reviewTrack.style.transition = ""; });
  };
  const updateReviewControls = () => { prepareReviewTrack(); const hasMoreThanVisible = reviewTotal > 4; reviewPrev?.toggleAttribute("hidden", !hasMoreThanVisible); reviewNext?.toggleAttribute("hidden", !hasMoreThanVisible); };
  const renderReviews = () => { const reviews = readReviews(); const average = reviews.length ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length : 0; const averageNode = document.querySelector("#reviewsAverage"); const starsNode = document.querySelector("#reviewsAverageStars"); const countNode = document.querySelector("#reviewsCount"); if (averageNode) averageNode.textContent = average.toFixed(1); if (starsNode) { starsNode.innerHTML = Array.from({ length: 5 }, (_, index) => `<i class="fa-solid fa-star${index < Math.round(average) ? " is-filled" : ""}" aria-hidden="true"></i>`).join(""); } if (countNode) countNode.textContent = reviews.length ? `${reviews.length} reseña${reviews.length === 1 ? "" : "s"}` : "Aún no hay reseñas"; if (reviewsList) reviewsList.innerHTML = reviews.length ? reviews.map((review) => `<article class="review-card"><div class="review-card-top"><strong>${review.name}</strong><span>${Array.from({ length: 5 }, (_, index) => `<i class="fa-solid fa-star${index < review.rating ? " is-filled" : ""}" aria-hidden="true"></i>`).join("")}</span></div><p>${review.text}</p></article>`).join("") : `<p class="reviews-empty">Sé la primera persona en compartir su experiencia con Fixelar.</p>`; };
  renderReviews();
  updateReviewControls();
  reviewForm?.addEventListener("submit", (event) => { event.preventDefault(); const formData = new FormData(reviewForm); const reviews = readReviews(); reviews.unshift({ name: String(formData.get("name")).trim(), rating: Number(formData.get("rating")), text: String(formData.get("text")).trim() }); localStorage.setItem(reviewStorageKey, JSON.stringify(reviews.slice(0, 50))); reviewForm.reset(); const feedback = document.querySelector("#reviewFeedback"); if (feedback) feedback.textContent = "Tu reseña se guardó en este navegador."; renderReviews(); updateReviewControls(); });
  reviewFloatButton?.addEventListener("click", () => { if (!reviewModal) return; reviewModal.hidden = !reviewModal.hidden; document.body.classList.toggle("modal-open", !reviewModal.hidden); if (!reviewModal.hidden) document.querySelector("#reviewName")?.focus(); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && reviewModal && !reviewModal.hidden) closeReviewModal(); });
  const moveReviewSlide = (direction) => {
    if (!reviewTrack || reviewTotal <= 4 || reviewMoving || !reviewStep) return;
    reviewMoving = true;
    reviewPosition += direction;
    setReviewPosition(true);
    let settled = false;
    const settle = () => {
      if (settled) return;
      settled = true;
      reviewTrack?.removeEventListener("transitionend", settle);
      if (reviewMoveTimer) window.clearTimeout(reviewMoveTimer);
      const needsLoopReset = reviewPosition <= 0 || reviewPosition >= reviewTotal * 2;
      if (needsLoopReset) {
        reviewPosition = reviewTotal;
        setReviewPosition(false);
        reviewTrack?.getBoundingClientRect();
        requestAnimationFrame(() => { if (reviewTrack) reviewTrack.style.transition = ""; reviewMoving = false; });
      } else {
        reviewMoving = false;
      }
    };
    reviewTrack.addEventListener("transitionend", settle, { once: true });
    reviewMoveTimer = window.setTimeout(settle, 700);
  };
  let reviewDragStart = null;
  const pauseReviewAuto = () => { if (reviewAutoTimer) { window.clearTimeout(reviewAutoTimer); reviewAutoTimer = null; } };
  const restartReviewAuto = (delay = 4200) => { pauseReviewAuto(); reviewAutoTimer = window.setTimeout(() => { reviewAutoTimer = null; moveReviewSlide(1); restartReviewAuto(); }, delay); };
  const manualReviewMove = (direction) => { pauseReviewAuto(); moveReviewSlide(direction); restartReviewAuto(10000); };
  reviewsList?.addEventListener("pointerdown", (event) => { if (event.pointerType === "mouse" && event.button !== 0) return; pauseReviewAuto(); reviewDragStart = event.clientX; reviewsList.classList.add("is-dragging"); reviewsList.setPointerCapture?.(event.pointerId); });
  reviewsList?.addEventListener("pointerup", (event) => { if (reviewDragStart === null) return; const distance = event.clientX - reviewDragStart; reviewDragStart = null; reviewsList.classList.remove("is-dragging"); if (Math.abs(distance) > 40) manualReviewMove(distance < 0 ? 1 : -1); else restartReviewAuto(10000); });
  reviewsList?.addEventListener("pointercancel", () => { reviewDragStart = null; reviewsList.classList.remove("is-dragging"); restartReviewAuto(10000); });
  reviewPrev?.addEventListener("click", () => manualReviewMove(-1));
  reviewNext?.addEventListener("click", () => manualReviewMove(1));
  restartReviewAuto();
  const serviceGrid = document.querySelector("#service-grid");
  if (app?.services && serviceGrid) {
    const serviceDetails = {
      "soluciones-tecnologicas": {
        eyebrow: "SOLUCIONES TECNOLÓGICAS",
        title: "Tecnología que ordena tu avance.",
        lead: "Diseñamos soluciones digitales alineadas con los objetivos, procesos y oportunidades de tu empresa.",
        points: ["Entendemos tus retos y prioridades", "Diseñamos una dirección tecnológica clara", "Construimos una base preparada para evolucionar"],
      },
      "desarrollo-web": { eyebrow: "DESARROLLO WEB", title: "Una presencia digital lista para avanzar.", lead: "Creamos sitios web profesionales, responsive y preparados para convertir visitas en oportunidades.", points: ["Estructura clara para tus objetivos", "Experiencia coherente en cada pantalla", "Base preparada para crecer contigo"] },
      "desarrollo-software": { eyebrow: "DESARROLLO DE SOFTWARE", title: "Software pensado para tu forma de trabajar.", lead: "Construimos software a medida para resolver procesos específicos y mejorar la operación.", points: ["Analizamos el proceso que quieres mejorar", "Organizamos una solución comprensible", "Acompañamos la evolución del producto"] },
      "desarrollo-de-apps": { eyebrow: "DESARROLLO DE APPS", title: "Ideas que se convierten en experiencias útiles.", lead: "Convertimos ideas y procesos en aplicaciones claras, útiles y preparadas para crecer.", points: ["Definimos el propósito de la aplicación", "Priorizamos una experiencia sencilla", "Diseñamos una base preparada para evolucionar"] },
      automatizaciones: { eyebrow: "AUTOMATIZACIONES", title: "Menos tareas repetitivas. Más claridad.", lead: "Reducimos tareas repetitivas, errores y tiempos operativos mediante automatización.", points: ["Identificamos oportunidades de mejora", "Ordenamos el flujo de trabajo", "Acompañamos la implementación de la solución"] },
      "asesoria-tecnologica": { eyebrow: "ASESORÍA TECNOLÓGICA", title: "Decisiones tecnológicas con dirección.", lead: "Te ayudamos a priorizar necesidades y tomar mejores decisiones tecnológicas.", points: ["Ponemos contexto a tus necesidades", "Priorizamos lo que realmente importa", "Definimos próximos pasos comprensibles"] },
      "impulso-para-empresas": { eyebrow: "IMPULSO PARA EMPRESAS", title: "Una base digital para seguir creciendo.", lead: "Combinamos estrategia, diseño y desarrollo para impulsar la evolución digital de tu empresa.", points: ["Conectamos objetivos y oportunidades", "Organizamos una ruta de transformación", "Construimos claridad para avanzar"] },
    };
    serviceGrid.innerHTML = app.services.map((service) => {
      return `<article class="service-card interactive-card"><div class="service-icon"><i class="fa-solid ${service.icon}" aria-hidden="true"></i></div><h3>${service.name}</h3><p>${service.description}</p><a href="#servicio-${service.slug}" data-service="${service.slug}" aria-label="Conocer ${service.name}">Conocer solución <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></article>`;
    }).join("");
    const serviceModal = document.querySelector("#serviceModal");
    const serviceModalContent = document.querySelector("#serviceModalContent");
    const closeServiceModal = () => { if (serviceModal) { serviceModal.hidden = true; document.body.classList.remove("modal-open"); } };
    const openServiceModal = (trigger) => {
      const detail = serviceDetails[trigger.dataset.service] || { eyebrow: "SERVICIO Fixelar", title: trigger.dataset.service, lead: "Conoce cómo podemos ayudarte a avanzar con tecnología.", points: [] };
      if (!serviceModalContent || !serviceModal) return;
      const serviceIcon = trigger.closest(".service-card")?.querySelector(".service-icon i")?.className || "fa-solid fa-layer-group";
      serviceModalContent.innerHTML = `<div class="service-modal-copy"><p class="eyebrow">${detail.eyebrow}</p><h2 id="serviceModalTitle">${detail.title}</h2><p class="service-modal-lead">${detail.lead}</p><ul>${detail.points.map((point) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${point}</li>`).join("")}</ul><a class="button" href="#contacto" data-close-service>Hablemos de tu proyecto <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a></div><div class="service-modal-visual" aria-hidden="true"><div class="service-visual-grid"></div><div class="service-visual-orb"></div><div class="service-visual-mark"><img src="../../../Assets/Logos/Logo.png" alt=""><i class="${serviceIcon}"></i></div><span>FIXELAR / SOLUTION_READY</span></div>`;
      serviceModal.hidden = false; document.body.classList.add("modal-open");
      serviceModal.querySelector("[data-close-service]")?.addEventListener("click", (event) => { event.preventDefault(); closeServiceModal(); window.setTimeout(() => document.querySelector("#contacto")?.scrollIntoView({ behavior: "smooth" }), 0); }, { once: true });
    };
    serviceGrid.addEventListener("click", (event) => { const trigger = event.target.closest("[data-service]"); if (trigger) { event.preventDefault(); openServiceModal(trigger); } });
    document.querySelector("#closeServiceModal")?.addEventListener("click", closeServiceModal);
    serviceModal?.querySelector("[data-close-service-modal]")?.addEventListener("click", closeServiceModal);
    document.addEventListener("keydown", (event) => { if (event.key === "Escape" && serviceModal && !serviceModal.hidden) closeServiceModal(); });
  }
  const grid = document.querySelector("#application-grid");
  if (app?.applications && grid) {
    grid.innerHTML =
      app.applications
        .map(
          (item, index) =>
            `<article class="app-card interactive-card" style="--product-accent:${item.accent};--card-index:${index}"><div class="app-icon">${item.logo ? `<img src="${item.logo}" alt="Logo de ${item.name}" loading="lazy">` : `<i class="fa-solid ${item.icon}" aria-hidden="true"></i>`}</div><p class="eyebrow">${item.category}</p><h3>${item.name}</h3><p>${item.description}</p><a href="#contacto" aria-label="Conocer más sobre ${item.name}">Conocer más <i class="fa-solid fa-arrow-right"></i></a></article>`,
        )
        .join("") +
      ``;
    const cards = [...grid.querySelectorAll(".app-card")];
    let activeCard = 0;
    let lastCardActivation = 0;
    const updateCarousel = () => {
      cards.forEach((card, index) => {
        let relative = index - activeCard;
        if (relative > Math.floor(cards.length / 2)) relative -= cards.length;
        if (relative < -Math.floor(cards.length / 2)) relative += cards.length;
        const visible = Math.abs(relative) <= 2;
        const distance = Math.abs(relative);
        card.classList.toggle("is-active", visible && relative === 0);
        card.classList.toggle("is-left", visible && relative < 0);
        card.classList.toggle("is-right", visible && relative > 0);
        card.classList.toggle("is-hidden", !visible);
        card.setAttribute("aria-hidden", String(!visible));
        card.style.setProperty("--fan-offset", `${relative * 145}px`);
        card.style.setProperty("--fan-angle", `${relative * 9}deg`);
        card.style.setProperty("--fan-scale", relative === 0 ? "1.08" : `${Math.max(.72, .94 - distance * .055)}`);
        card.style.setProperty("--fan-lift", `${Math.min(distance, 2) * 10}px`);
        card.style.setProperty("--fan-z", `${20 - distance}`);
        card.style.setProperty("--orbit-angle", `${relative * 34}deg`);
        card.style.setProperty("--orbit-radius", `${relative === 0 ? 0 : 270 + distance * 24}px`);
        card.style.setProperty("--orbit-depth", `${-260 - distance * 70}px`);
      });
    };
    const moveCarousel = (direction) => { activeCard = (activeCard + direction + cards.length) % cards.length; updateCarousel(); };
    let appAutoTimer = null;
    const pauseAppsAuto = () => { if (appAutoTimer) { window.clearTimeout(appAutoTimer); appAutoTimer = null; } };
    const restartAppsAuto = (delay = 4200) => { pauseAppsAuto(); appAutoTimer = window.setTimeout(() => { appAutoTimer = null; moveCarousel(1); restartAppsAuto(); }, delay); };
    const activateCard = (card) => {
      const now = Date.now();
      if (now - lastCardActivation < 350) return;
      const index = cards.indexOf(card);
      if (index < 0) return;
      lastCardActivation = now;
      activeCard = index;
      updateCarousel();
      pauseAppsAuto();
      restartAppsAuto(10000);
    };
    document.querySelector("#carouselPrev")?.addEventListener("click", () => { pauseAppsAuto(); moveCarousel(-1); restartAppsAuto(10000); });
    document.querySelector("#carouselNext")?.addEventListener("click", () => { pauseAppsAuto(); moveCarousel(1); restartAppsAuto(10000); });
    const carousel = document.querySelector(".application-carousel");
    let dragStart = null;
    let dragCard = null;
    let dragDistance = 0;
    let ignoreClickUntil = 0;
    grid.addEventListener("pointerdown", (event) => {
      pauseAppsAuto();
      dragStart = event.clientX;
      dragDistance = 0;
      dragCard = event.target.closest(".app-card");
    });
    grid.addEventListener("pointermove", (event) => {
      if (dragStart !== null) dragDistance = Math.abs(event.clientX - dragStart);
    });
    grid.addEventListener("pointerup", (event) => {
      if (dragStart === null) return;
      const distance = event.clientX - dragStart;
      if (Math.abs(distance) > 45) {
        ignoreClickUntil = Date.now() + 250;
        moveCarousel(distance < 0 ? 1 : -1);
        restartAppsAuto(10000);
      }
      else if (dragCard) activateCard(dragCard);
      dragStart = null;
      dragCard = null;
      dragDistance = 0;
    });
    grid.addEventListener("pointercancel", () => { dragStart = null; dragCard = null; dragDistance = 0; restartAppsAuto(10000); });
    grid.addEventListener("click", (event) => {
      if (Date.now() < ignoreClickUntil || dragDistance > 10) return;
      const card = event.target.closest(".app-card");
      if (card) activateCard(card);
    });
    updateCarousel();
    restartAppsAuto();
  }
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".site-nav");
  toggle?.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    nav.classList.toggle("open", !open);
  });
  let navigationRequest = 0;
  const scrollToSection = (selector) => {
    if (selector === "#inicio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const target = document.querySelector(selector);
    if (target) {
      const requestId = ++navigationRequest;
      target.classList.add("is-visible");
      const positionSection = async () => {
        if (document.fonts?.ready) await document.fonts.ready;
        const imagesReady = Promise.allSettled([...document.images].map((image) => image.complete ? Promise.resolve() : new Promise((resolve) => { image.addEventListener("load", resolve, { once: true }); image.addEventListener("error", resolve, { once: true }); })));
        await Promise.race([imagesReady, new Promise((resolve) => window.setTimeout(resolve, 300))]);
        await new Promise((resolve) => window.requestAnimationFrame(resolve));
        if (requestId !== navigationRequest) return;
        const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 78;
        const firstTitle = target.querySelector(".eyebrow") || target.querySelector("h1, h2, h3") || target;
        const titleGap = 72;
        const destination = Math.max(0, Math.round(firstTitle.getBoundingClientRect().top + window.scrollY - headerHeight - titleGap));
        window.scrollTo({ top: destination, behavior: "auto" });
      };
      positionSection();
    }
  };
  [...(nav?.querySelectorAll("a") || []), ...(document.querySelectorAll('.brand[href="#inicio"]') || [])].forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.detail > 1) { event.preventDefault(); return; }
      const selector = link.getAttribute("href");
      if (selector) { event.preventDefault(); scrollToSection(selector); }
      toggle?.setAttribute("aria-expanded", "false");
      nav?.classList.remove("open");
    }),
  );
  const navSections = [...document.querySelectorAll("main > section[id]")];
  const navLinks = [...document.querySelectorAll(".site-nav a")];
  let activeNavFrame = 0;
  const updateActiveNav = () => {
    activeNavFrame = 0;
    const headerHeight = document.querySelector(".site-header")?.getBoundingClientRect().height || 78;
    const marker = headerHeight + Math.min(150, window.innerHeight * .28);
    const passedSections = navSections.filter((section) => section.getBoundingClientRect().top <= marker);
    let current = passedSections[passedSections.length - 1] || navSections[0];
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = navSections[navSections.length - 1] || current;
    const currentHref = `#${current?.id}`;
    const activeHref = navLinks.some((link) => link.getAttribute("href") === currentHref)
      ? currentHref
      : navLinks[navLinks.length - 1]?.getAttribute("href");
    navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === activeHref));
  };
  const scheduleActiveNav = () => { if (!activeNavFrame) activeNavFrame = window.requestAnimationFrame(updateActiveNav); };
  window.addEventListener("scroll", scheduleActiveNav, { passive: true });
  window.addEventListener("resize", scheduleActiveNav, { passive: true });
  const activeSectionObserver = new IntersectionObserver(scheduleActiveNav, { threshold: [0, 0.1, 0.25, 0.5] });
  navSections.forEach((section) => activeSectionObserver.observe(section));
  updateActiveNav();
  const revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add("is-visible"); revealObserver.unobserve(entry.target); } }), { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
  const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  if (canHover) {
    document.querySelectorAll(".interactive-card").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const bounds = card.getBoundingClientRect();
        const x = (event.clientX - bounds.left) / bounds.width;
        const y = (event.clientY - bounds.top) / bounds.height;
        card.style.setProperty("--rotate-x", `${(0.5 - y) * 5}deg`);
        card.style.setProperty("--rotate-y", `${(x - 0.5) * 5}deg`);
        card.style.setProperty("--pointer-x", `${x * 100}%`);
        card.style.setProperty("--pointer-y", `${y * 100}%`);
      });
      card.addEventListener("pointerleave", () => { card.style.setProperty("--rotate-x", "0deg"); card.style.setProperty("--rotate-y", "0deg"); });
    });
    const heroVisual = document.querySelector(".hero-visual");
    heroVisual?.addEventListener("pointermove", (event) => { const bounds = heroVisual.getBoundingClientRect(); heroVisual.style.setProperty("--hero-x", `${(event.clientX - bounds.left) / bounds.width - 0.5}`); heroVisual.style.setProperty("--hero-y", `${(event.clientY - bounds.top) / bounds.height - 0.5}`); });
    heroVisual?.addEventListener("pointerleave", () => { heroVisual.style.setProperty("--hero-x", "0"); heroVisual.style.setProperty("--hero-y", "0"); });
  }
  const modal = document.querySelector("#accessModal");
  const openAccess = document.querySelector("#openAccess");
  const closeAccess = document.querySelector("#closeAccess");
  const feedback = document.querySelector("#accessFeedback");
  const closeModal = () => { modal.hidden = true; document.body.classList.remove("modal-open"); feedback.textContent = ""; };
  openAccess?.addEventListener("click", () => { modal.hidden = false; document.querySelector("#accessEmail")?.focus(); });
  closeAccess?.addEventListener("click", closeModal);
  modal?.querySelector("[data-close-access]")?.addEventListener("click", closeModal);
  document.addEventListener("keydown", (event) => { if (event.key === "Escape" && modal && !modal.hidden) closeModal(); });
  document.querySelector("#googleAccess")?.addEventListener("click", () => { feedback.textContent = "La conexión con Google estará disponible próximamente."; });
  document.querySelector("#emailAccess")?.addEventListener("submit", (event) => { event.preventDefault(); feedback.textContent = "El acceso por correo estará disponible próximamente."; });
  const contactFloatButton = document.querySelector("#contactFloatButton");
  const contactFloatCard = document.querySelector("#contactFloatCard");
  const toggleContactFloat = (open) => { if (!contactFloatButton || !contactFloatCard) return; contactFloatCard.hidden = !open; contactFloatButton.setAttribute("aria-expanded", String(open)); };
  contactFloatButton?.addEventListener("click", () => toggleContactFloat(contactFloatCard.hidden));
  document.addEventListener("click", (event) => { if (!event.target.closest(".contact-float")) toggleContactFloat(false); });
  document.addEventListener("keydown", (event) => { if (event.key === "Escape") toggleContactFloat(false); });
});
