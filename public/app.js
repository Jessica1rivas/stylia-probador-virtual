const garments = [
  {
    id: "vestido-champagne",
    name: "Vestido Satin Champán",
    category: "Vestidos",
    price: "S/ 129.90",
    fabric: "Satén drapeado con tul interior",
    hangerType: "wooden",
    image: "assets/prendas/01_vestido_champagne.png"
  },
  {
    id: "top-azul-luna",
    name: "Top Drapeado Luna",
    category: "Tops",
    price: "S/ 69.90",
    fabric: "Punto suave con broche cristal",
    hangerType: "wooden",
    image: "assets/prendas/02_top_azul_gris_manga_larga.png"
  },
  {
    id: "top-halter-rosa",
    name: "Top Halter Encaje Rosa",
    category: "Tops",
    price: "S/ 64.90",
    fabric: "Satén rosa con guipur floral",
    hangerType: "wooden",
    image: "assets/prendas/03_top_halter_rosa.png"
  },
  {
    id: "falda-azul-marina",
    name: "Falda Volados Sirena",
    category: "Faldas",
    price: "S/ 99.90",
    fabric: "Organza vaporosa con perlas",
    hangerType: "clips",
    image: "assets/prendas/04_falda_azul_marina.png"
  },
  {
    id: "top-asimetrico-marino",
    name: "Top Asimétrico Marino",
    category: "Tops",
    price: "S/ 59.90",
    fabric: "Modal elástico fruncido",
    hangerType: "wooden",
    image: "assets/prendas/05_top_asimetrico_marino.png"
  },
  {
    id: "polo-retro-negro",
    name: "Polo Retro Bicolor",
    category: "Tops",
    price: "S/ 54.90",
    fabric: "Algodón peinado corte boxy",
    hangerType: "wooden",
    image: "assets/prendas/06_polo_retro_negro.png"
  }
];

/* =========================================================================
   INTERACTIVIDAD 2026: LUZ DEL CURSOR, PARALLAX DEL PORTAL Y SCROLL REVEAL
   ========================================================================= */
const portalRingParallax = document.getElementById("portalRingParallax");
const portalModelParallax = document.getElementById("portalModelParallax");

window.addEventListener("pointermove", e => {
  const xPct = (e.clientX / window.innerWidth) * 100;
  const yPct = (e.clientY / window.innerHeight) * 100;
  document.documentElement.style.setProperty("--mx", `${xPct.toFixed(1)}%`);
  document.documentElement.style.setProperty("--my", `${yPct.toFixed(1)}%`);

  if (window.innerWidth > 760 && portalRingParallax && portalModelParallax) {
    const normX = (e.clientX / window.innerWidth - 0.5) * 2;
    const normY = (e.clientY / window.innerHeight - 0.5) * 2;
    portalRingParallax.style.transform = `translate(calc(-50% + ${normX * -14}px), calc(-50% + ${normY * -10}px))`;
    portalModelParallax.style.transform = `translate(${normX * 10}px, ${normY * 6}px)`;
  }
});

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal-up").forEach(el => revealObserver.observe(el));

/* =========================================================================
   GANCHO DE MADERA REALISTA Y CARRUSEL DE CLÓSET CON VOLTEO 3D
   ========================================================================= */
function buildRealisticHangerSVG(uid, withClips = false) {
  return `
    <svg class="realistic-hanger-svg" viewBox="0 0 220 98" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="woodGrad_${uid}" x1="18" y1="36" x2="202" y2="76" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#e5b893"/>
          <stop offset="48%" stop-color="#f0caa8"/>
          <stop offset="50%" stop-color="#d59f75"/>
          <stop offset="100%" stop-color="#e8be9a"/>
        </linearGradient>
        <linearGradient id="chromeGrad_${uid}" x1="95" y1="2" x2="125" y2="38" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#ffffff"/>
          <stop offset="45%" stop-color="#94a3b8"/>
          <stop offset="75%" stop-color="#334155"/>
          <stop offset="100%" stop-color="#e2e8f0"/>
        </linearGradient>
      </defs>
      <path d="M101 18 C101 6, 121 5, 121 17 C121 24, 110 27, 110 34 L110 41"
            stroke="url(#chromeGrad_${uid})" stroke-width="3.6" stroke-linecap="round"/>
      ${
        withClips
          ? `
        <path d="M36 69 L36 80 Q36 83 40 83 L180 83 Q184 83 184 80 L184 69"
              stroke="#94a3b8" stroke-width="2.1" fill="none"/>
        <rect x="62" y="76" width="11" height="20" rx="2" fill="url(#chromeGrad_${uid})" stroke="#64748b" stroke-width="1"/>
        <line x1="65" y1="80" x2="70" y2="80" stroke="#475569" stroke-width="1"/>
        <line x1="65" y1="83" x2="70" y2="83" stroke="#475569" stroke-width="1"/>
        <rect x="147" y="76" width="11" height="20" rx="2" fill="url(#chromeGrad_${uid})" stroke="#64748b" stroke-width="1"/>
        <line x1="150" y1="80" x2="155" y2="80" stroke="#475569" stroke-width="1"/>
        <line x1="150" y1="83" x2="155" y2="83" stroke="#475569" stroke-width="1"/>
      `
          : ""
      }
      <path d="M110 38
               C101 38, 94 45, 84 52
               L32 67
               L29 64
               L26 68
               L12 73
               C8 75, 8 81, 13 80
               L87 59
               C98 55, 104 51, 110 51
               C116 51, 122 55, 133 59
               L207 80
               C212 81, 212 75, 208 73
               L194 68
               L191 64
               L188 67
               L136 52
               C126 45, 119 38, 110 38 Z"
            fill="url(#woodGrad_${uid})"
            stroke="#c68d63"
            stroke-width="1.1"/>
      <line x1="110" y1="38.5" x2="110" y2="50.8" stroke="#b97f56" stroke-width="1"/>
    </svg>
  `;
}

const personInput = document.getElementById("personInput");
const uploadZone = document.getElementById("uploadZone");
const personDropTarget = document.getElementById("personDropTarget");
const garmentInput = document.getElementById("garmentInput");
const triggerGarmentUploadBtn = document.getElementById("triggerGarmentUploadBtn");

const photoPreviewWrap = document.getElementById("photoPreviewWrap");
const photoPreview = document.getElementById("photoPreview");
const appliedGarmentBadge = document.getElementById("appliedGarmentBadge");
const appliedGarmentMini = document.getElementById("appliedGarmentMini");
const appliedGarmentTitle = document.getElementById("appliedGarmentTitle");

const resultStage = document.getElementById("resultStage");
const resultImage = document.getElementById("resultImage");
const aiLoadingOverlay = document.getElementById("aiLoadingOverlay");

const viewInputBtn = document.getElementById("viewInputBtn");
const viewResultBtn = document.getElementById("viewResultBtn");
const retakePhotoBtn = document.getElementById("retakePhotoBtn");

const fitSizeSelect = document.getElementById("fitSize");
const fitCutSelect = document.getElementById("fitCut");

const tryButton = document.getElementById("tryButton");
const downloadButton = document.getElementById("downloadButton");
const statusMessage = document.getElementById("statusMessage");
const garmentGrid = document.getElementById("garmentGrid");
const carouselDots = document.getElementById("carouselDots");

const wearingEmpty = document.getElementById("wearingEmpty");
const wearingActive = document.getElementById("wearingActive");
const selectedGarmentThumb = document.getElementById("selectedGarmentThumb");
const selectedGarmentCat = document.getElementById("selectedGarmentCat");
const selectedGarmentName = document.getElementById("selectedGarmentName");
const selectedGarmentPrice = document.getElementById("selectedGarmentPrice");
const garmentSourceBadge = document.getElementById("garmentSourceBadge");
const checkPhoto = document.getElementById("checkPhoto");
const checkGarment = document.getElementById("checkGarment");

const hangerStrip = document.getElementById("hangerStrip");
const hangerPrevBtn = document.getElementById("hangerPrevBtn");
const hangerNextBtn = document.getElementById("hangerNextBtn");
const toggleHangerSearch = document.getElementById("toggleHangerSearch");
const toggleAutoPlayBtn = document.getElementById("toggleAutoPlayBtn");
const hangerSearchWrap = document.getElementById("hangerSearchWrap");
const garmentSearchInput = document.getElementById("garmentSearchInput");
const closetSpotlightText = document.getElementById("closetSpotlightText");
const applySelectedToPhotoBtn = document.getElementById("applySelectedToPhotoBtn");

const tabCamera = document.getElementById("tabCamera");
const tabUpload = document.getElementById("tabUpload");
const cameraModeWrap = document.getElementById("cameraModeWrap");
const uploadModeWrap = document.getElementById("uploadModeWrap");
const switchToUploadLink = document.getElementById("switchToUploadLink");

const cameraStartBox = document.getElementById("cameraStartBox");
const startCameraBtn = document.getElementById("startCameraBtn");
const cameraStage = document.getElementById("cameraStage");
const cameraVideo = document.getElementById("cameraVideo");
const switchCameraBtn = document.getElementById("switchCameraBtn");
const captureBtn = document.getElementById("captureBtn");
const timerCaptureBtn = document.getElementById("timerCaptureBtn");
const countdownBadge = document.getElementById("countdownBadge");
const captureCanvas = document.getElementById("captureCanvas");

let personFile = null;
let selectedGarment = null;
let flippedGarmentId = null;
let currentResultUrl = null;
let customGarmentObjectUrl = null;
let mediaStream = null;
let currentFacingMode = "user";
let activeSourceMode = "upload";

let activeCategory = "Todos";
let activeSearchQuery = "";
let isAutoScrolling = true;
let isClosetHovered = false;
let autoScrollPos = 0;
let currentFilteredCount = garments.length;
let svgCounter = 0;

function switchSourceMode(mode) {
  activeSourceMode = mode;
  tabCamera.classList.toggle("active", mode === "camera");
  tabUpload.classList.toggle("active", mode === "upload");

  if (mode === "upload") {
    stopCamera();
    cameraStage.classList.add("hidden");
    cameraStartBox.classList.remove("hidden");
    cameraModeWrap.classList.add("hidden");
    if (!personFile) {
      uploadModeWrap.classList.remove("hidden");
    }
  } else {
    uploadModeWrap.classList.add("hidden");
    if (!personFile) {
      cameraModeWrap.classList.remove("hidden");
    }
  }
}

tabCamera.addEventListener("click", () => switchSourceMode("camera"));
tabUpload.addEventListener("click", () => switchSourceMode("upload"));
switchToUploadLink.addEventListener("click", () => switchSourceMode("upload"));
triggerGarmentUploadBtn.addEventListener("click", () => garmentInput.click());

function showStageView(which) {
  if (which === "result" && currentResultUrl) {
    photoPreviewWrap.classList.add("hidden");
    resultStage.classList.remove("hidden");
    viewResultBtn.classList.add("active");
    viewInputBtn.classList.remove("active");
  } else if (personFile) {
    resultStage.classList.add("hidden");
    photoPreviewWrap.classList.remove("hidden");
    viewInputBtn.classList.add("active");
    viewResultBtn.classList.remove("active");
  }
}

viewInputBtn.addEventListener("click", () => showStageView("input"));
viewResultBtn.addEventListener("click", () => showStageView("result"));

function updateInspector() {
  checkPhoto.classList.toggle("done", Boolean(personFile));
  checkGarment.classList.toggle("done", Boolean(selectedGarment));
  tryButton.disabled = !(personFile && selectedGarment);
  applySelectedToPhotoBtn.disabled = !selectedGarment;

  if (!selectedGarment) {
    wearingEmpty.classList.remove("hidden");
    wearingActive.classList.add("hidden");
    appliedGarmentBadge.classList.add("hidden");
    garmentSourceBadge.textContent = "Sin elegir";
    garmentSourceBadge.classList.remove("ready");
    closetSpotlightText.textContent =
      "Carrusel en movimiento · Haz clic en cualquier prenda para voltearla y colocarla en tu foto";
    return;
  }

  wearingEmpty.classList.add("hidden");
  wearingActive.classList.remove("hidden");
  selectedGarmentThumb.src = selectedGarment.image;
  selectedGarmentCat.textContent = selectedGarment.file ? "PRENDA COLGADA POR TI" : selectedGarment.category.toUpperCase();
  selectedGarmentName.textContent = selectedGarment.name;
  selectedGarmentPrice.textContent = selectedGarment.price;
  garmentSourceBadge.textContent = selectedGarment.file ? "Foto propia" : "Clóset web";
  garmentSourceBadge.classList.add("ready");

  appliedGarmentMini.src = selectedGarment.image;
  appliedGarmentTitle.textContent = selectedGarment.name;
  appliedGarmentBadge.classList.remove("hidden");

  closetSpotlightText.innerHTML = `Prenda elegida y volteada: <strong>${selectedGarment.name}</strong> (${selectedGarment.price}) · Vuelve a hacer clic para girarla`;
}

function syncCardStates() {
  document.querySelectorAll(".closet-hanger-card").forEach(el => {
    const id = el.dataset.garmentId;
    const isSelected = selectedGarment?.id === id;
    const isFlipped = flippedGarmentId === id;

    el.classList.toggle("selected", isSelected);
    el.classList.toggle("is-flipped", isFlipped);

    const existingChk = el.querySelector(".selected-check");
    if (existingChk) existingChk.remove();
    if (isSelected) {
      el.insertAdjacentHTML("beforeend", '<span class="selected-check">✓</span>');
    }
  });
}

function selectGarmentFromCloset(item, scrollToStage = false, toggleFlip = true) {
  if (customGarmentObjectUrl && item.id !== "custom-upload") {
    URL.revokeObjectURL(customGarmentObjectUrl);
    customGarmentObjectUrl = null;
    garmentInput.value = "";
  }

  if (toggleFlip) {
    if (selectedGarment?.id === item.id) {
      flippedGarmentId = flippedGarmentId === item.id ? null : item.id;
    } else {
      flippedGarmentId = item.id;
    }
  } else {
    flippedGarmentId = item.id;
  }

  selectedGarment = item;
  syncCardStates();
  updateInspector();

  if (personFile) {
    showStageView("input");
    statusMessage.textContent = `Prenda "${item.name}" seleccionada y colocada en tu foto.`;
  } else {
    statusMessage.textContent = `Prenda "${item.name}" seleccionada. Ahora sube tu fotografía arriba.`;
  }

  if (scrollToStage) {
    document.getElementById("probador")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function createHangerCard(item) {
  svgCounter += 1;
  const isBottom = item.hangerType === "clips" || item.category === "Faldas" || item.category === "Pantalones";
  const isSelected = selectedGarment?.id === item.id;
  const isFlipped = flippedGarmentId === item.id;

  const card = document.createElement("button");
  card.type = "button";
  card.className = `closet-hanger-card ${isSelected ? "selected" : ""} ${isFlipped ? "is-flipped" : ""}`;
  card.dataset.garmentId = item.id;
  card.draggable = true;
  card.title = `Clic para voltear y elegir "${item.name}"`;
  card.innerHTML = `
    ${buildRealisticHangerSVG(svgCounter, isBottom)}
    <div class="garment-flip-stage ${isBottom ? "is-bottom-garment" : ""}">
      <div class="garment-face garment-face-front">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
      </div>
      <div class="garment-face garment-face-back">
        <img src="${item.image}" alt="${item.name} vista volteada" loading="lazy">
        <div class="garment-back-tag">
          <span>✦ SELECCIONADA · ${item.category}</span>
          <p>${item.fabric || "Calce IA listo para probar"}</p>
        </div>
      </div>
    </div>
    <div class="garment-floating-label">
      <b>${item.name}</b>
      <small>${item.price}</small>
    </div>
    ${isSelected ? '<span class="selected-check">✓</span>' : ""}
  `;

  card.addEventListener("click", () => selectGarmentFromCloset(item, false, true));

  card.addEventListener("dragstart", event => {
    event.dataTransfer.setData("text/plain", item.id);
    selectGarmentFromCloset(item, false, false);
  });

  return card;
}

function renderCarouselDots(count) {
  if (!carouselDots) return;
  carouselDots.innerHTML = "";
  for (let i = 0; i < count; i += 1) {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = `carousel-dot ${i === 0 ? "active" : ""}`;
    dot.ariaLabel = `Ir a prenda ${i + 1}`;
    dot.addEventListener("click", () => {
      const cardWidth = 249;
      autoScrollPos = i * cardWidth;
      hangerStrip.scrollLeft = autoScrollPos;
      updateActiveDot();
    });
    carouselDots.appendChild(dot);
  }
}

function updateActiveDot() {
  if (!carouselDots || currentFilteredCount <= 0) return;
  const cardWidth = 249;
  const activeIndex = Math.round(hangerStrip.scrollLeft / cardWidth) % currentFilteredCount;
  carouselDots.querySelectorAll(".carousel-dot").forEach((dot, idx) => {
    dot.classList.toggle("active", idx === activeIndex);
  });
}

function renderGarments(category = activeCategory, searchQuery = activeSearchQuery) {
  activeCategory = category;
  activeSearchQuery = searchQuery;
  garmentGrid.innerHTML = "";
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = garments
    .filter(item => category === "Todos" || item.category === category)
    .filter(
      item =>
        !normalizedQuery ||
        item.name.toLowerCase().includes(normalizedQuery) ||
        item.category.toLowerCase().includes(normalizedQuery)
    );

  currentFilteredCount = filtered.length;

  if (filtered.length === 0) {
    garmentGrid.innerHTML = `<p style="color:#1e293b;padding:90px 20px;font-weight:600;">No se encontraron prendas con ese filtro.</p>`;
    if (carouselDots) carouselDots.innerHTML = "";
    return;
  }

  const loopItems = filtered.length > 1 ? [...filtered, ...filtered, ...filtered] : filtered;
  loopItems.forEach(item => {
    garmentGrid.appendChild(createHangerCard(item));
  });

  renderCarouselDots(filtered.length);
  autoScrollPos = 0;
  hangerStrip.scrollLeft = 0;
}
renderGarments();

function stepClosetAutoScroll() {
  if (isAutoScrolling && !isClosetHovered && hangerStrip && currentFilteredCount > 1) {
    const cycleWidth = hangerStrip.scrollWidth / 3;
    if (cycleWidth > 0) {
      autoScrollPos += 0.95;
      if (autoScrollPos >= cycleWidth) {
        autoScrollPos -= cycleWidth;
      }
      hangerStrip.scrollLeft = autoScrollPos;
      updateActiveDot();
    }
  }
  requestAnimationFrame(stepClosetAutoScroll);
}
requestAnimationFrame(stepClosetAutoScroll);

garmentGrid?.addEventListener("mouseover", e => {
  if (e.target.closest(".closet-hanger-card")) {
    isClosetHovered = true;
  }
});
garmentGrid?.addEventListener("mouseout", e => {
  if (!e.relatedTarget || !e.relatedTarget.closest?.(".closet-hanger-card")) {
    isClosetHovered = false;
  }
});

toggleAutoPlayBtn?.addEventListener("click", () => {
  isAutoScrolling = !isAutoScrolling;
  toggleAutoPlayBtn.classList.toggle("active", isAutoScrolling);
  toggleAutoPlayBtn.textContent = isAutoScrolling ? "❚❚ Avanzando" : "▶ Pausado";
});

function nudgeCarousel(delta) {
  const cycleWidth = hangerStrip.scrollWidth / 3 || hangerStrip.scrollWidth;
  autoScrollPos = (hangerStrip.scrollLeft + delta + cycleWidth) % cycleWidth;
  hangerStrip.scrollLeft = autoScrollPos;
  updateActiveDot();
}

hangerPrevBtn?.addEventListener("click", () => nudgeCarousel(-249));
hangerNextBtn?.addEventListener("click", () => nudgeCarousel(249));

hangerStrip?.addEventListener("scroll", () => {
  if (isClosetHovered || !isAutoScrolling) {
    autoScrollPos = hangerStrip.scrollLeft;
    updateActiveDot();
  }
});

applySelectedToPhotoBtn?.addEventListener("click", () => {
  if (!selectedGarment) return;
  selectGarmentFromCloset(selectedGarment, true, false);
});

toggleHangerSearch?.addEventListener("click", () => {
  hangerSearchWrap.classList.toggle("hidden");
  if (!hangerSearchWrap.classList.contains("hidden")) {
    garmentSearchInput.focus();
  } else {
    garmentSearchInput.value = "";
    renderGarments(activeCategory, "");
  }
});
garmentSearchInput?.addEventListener("input", e => {
  renderGarments(activeCategory, e.target.value);
});

personDropTarget?.addEventListener("dragover", e => {
  e.preventDefault();
  personDropTarget.classList.add("garment-drop-active");
});
personDropTarget?.addEventListener("dragleave", () => {
  personDropTarget.classList.remove("garment-drop-active");
});
personDropTarget?.addEventListener("drop", e => {
  personDropTarget.classList.remove("garment-drop-active");
  const draggedGarmentId = e.dataTransfer?.getData("text/plain");
  if (draggedGarmentId) {
    e.preventDefault();
    const found = garments.find(g => g.id === draggedGarmentId);
    if (found) selectGarmentFromCloset(found, false, false);
  }
});

function setCustomGarment(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    statusMessage.textContent = "Selecciona una imagen válida para tu prenda.";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    statusMessage.textContent = "La imagen de la prenda supera el límite de 8 MB.";
    return;
  }
  if (customGarmentObjectUrl) URL.revokeObjectURL(customGarmentObjectUrl);
  customGarmentObjectUrl = URL.createObjectURL(file);

  const customItem = {
    id: "custom-upload",
    name: file.name,
    category: "Personalizada",
    price: "Tu propia prenda",
    file,
    image: customGarmentObjectUrl
  };

  selectGarmentFromCloset(customItem, true, false);
}
garmentInput.addEventListener("change", e => setCustomGarment(e.target.files[0]));

document.getElementById("removeCustomGarment").addEventListener("click", () => {
  if (customGarmentObjectUrl) URL.revokeObjectURL(customGarmentObjectUrl);
  customGarmentObjectUrl = null;
  garmentInput.value = "";
  selectedGarment = null;
  flippedGarmentId = null;
  syncCardStates();
  statusMessage.textContent = "Prenda quitada. Elige otra del carrusel o sube una foto.";
  updateInspector();
});

document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest(".category");
  if (!button) return;
  document.querySelectorAll(".category").forEach(el => el.classList.remove("active"));
  button.classList.add("active");
  renderGarments(button.dataset.category, activeSearchQuery);
});

function setPhotoFromFile(file) {
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    statusMessage.textContent = "Selecciona un archivo de imagen válido.";
    return;
  }
  if (file.size > 8 * 1024 * 1024) {
    statusMessage.textContent = "La imagen supera el límite de 8 MB.";
    return;
  }
  personFile = file;
  photoPreview.src = URL.createObjectURL(file);
  cameraModeWrap.classList.add("hidden");
  uploadModeWrap.classList.add("hidden");
  resultStage.classList.add("hidden");
  photoPreviewWrap.classList.remove("hidden");
  retakePhotoBtn.classList.remove("hidden");
  viewInputBtn.classList.add("active");
  viewResultBtn.classList.remove("active");
  statusMessage.textContent = selectedGarment
    ? `Foto cargada con "${selectedGarment.name}". Pulsa Generar Prueba Virtual.`
    : "Fotografía cargada. Ahora elige una prenda del carrusel inferior.";
  updateInspector();
}

personInput.addEventListener("change", e => setPhotoFromFile(e.target.files[0]));
uploadZone.addEventListener("dragover", e => {
  e.preventDefault();
  uploadZone.classList.add("dragging");
});
uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragging"));
uploadZone.addEventListener("drop", e => {
  e.preventDefault();
  uploadZone.classList.remove("dragging");
  if (e.dataTransfer.files?.length) {
    setPhotoFromFile(e.dataTransfer.files[0]);
  }
});

async function startCamera(facingMode = "user") {
  stopCamera();
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      throw new Error("Sin soporte de cámara");
    }
    mediaStream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: { ideal: facingMode }, width: { ideal: 1080 }, height: { ideal: 1440 } },
      audio: false
    });
    cameraVideo.srcObject = mediaStream;
    currentFacingMode = facingMode;
    cameraStage.classList.toggle("mirror", facingMode === "user");
    cameraStartBox.classList.add("hidden");
    photoPreviewWrap.classList.add("hidden");
    cameraStage.classList.remove("hidden");
    statusMessage.textContent = "Cámara activa. Alinea tu cuerpo con la silueta.";
  } catch {
    statusMessage.textContent = "No se detectó cámara en este equipo. Cambiando a Subir foto...";
    setTimeout(() => switchSourceMode("upload"), 1100);
  }
}

function stopCamera() {
  if (mediaStream) {
    mediaStream.getTracks().forEach(track => track.stop());
    mediaStream = null;
  }
}

function takeSnapshot() {
  if (!cameraVideo.videoWidth) return;
  captureCanvas.width = cameraVideo.videoWidth;
  captureCanvas.height = cameraVideo.videoHeight;
  const ctx = captureCanvas.getContext("2d");
  ctx.drawImage(cameraVideo, 0, 0, captureCanvas.width, captureCanvas.height);

  captureCanvas.toBlob(
    blob => {
      if (!blob) return;
      personFile = new File([blob], "captura-stylia.jpg", { type: "image/jpeg" });
      photoPreview.src = URL.createObjectURL(personFile);
      stopCamera();
      cameraModeWrap.classList.add("hidden");
      resultStage.classList.add("hidden");
      photoPreviewWrap.classList.remove("hidden");
      retakePhotoBtn.classList.remove("hidden");
      statusMessage.textContent = "Foto capturada. Elige una prenda del carrusel inferior.";
      updateInspector();
    },
    "image/jpeg",
    0.92
  );
}

startCameraBtn.addEventListener("click", () => startCamera("user"));
switchCameraBtn.addEventListener("click", () => startCamera(currentFacingMode === "user" ? "environment" : "user"));
captureBtn.addEventListener("click", takeSnapshot);

timerCaptureBtn.addEventListener("click", () => {
  let seconds = 3;
  countdownBadge.textContent = seconds;
  countdownBadge.classList.remove("hidden");
  timerCaptureBtn.disabled = true;
  captureBtn.disabled = true;

  const interval = setInterval(() => {
    seconds -= 1;
    if (seconds > 0) {
      countdownBadge.textContent = seconds;
    } else {
      clearInterval(interval);
      countdownBadge.classList.add("hidden");
      timerCaptureBtn.disabled = false;
      captureBtn.disabled = false;
      takeSnapshot();
    }
  }, 1000);
});

retakePhotoBtn.addEventListener("click", () => {
  personFile = null;
  personInput.value = "";
  currentResultUrl = null;
  viewResultBtn.disabled = true;
  downloadButton.disabled = true;
  retakePhotoBtn.classList.add("hidden");
  photoPreviewWrap.classList.add("hidden");
  resultStage.classList.add("hidden");
  updateInspector();

  if (activeSourceMode === "camera") {
    cameraModeWrap.classList.remove("hidden");
    startCamera(currentFacingMode);
  } else {
    uploadModeWrap.classList.remove("hidden");
  }
});

tryButton.addEventListener("click", async () => {
  if (!personFile || !selectedGarment) return;
  tryButton.disabled = true;
  tryButton.textContent = "Generando con IA...";
  aiLoadingOverlay.classList.remove("hidden");
  statusMessage.textContent = "Conectando con Hugging Face IA (puede tardar 15-40 segundos)...";

  try {
    let garmentFile;
    if (selectedGarment.file) {
      garmentFile = selectedGarment.file;
    } else {
      const garmentResponse = await fetch(selectedGarment.image);
      if (!garmentResponse.ok) throw new Error("No se pudo cargar la imagen de la prenda del clóset.");
      const garmentBlob = await garmentResponse.blob();
      garmentFile = new File([garmentBlob], `${selectedGarment.id}.png`, {
        type: garmentBlob.type || "image/png"
      });
    }

    const form = new FormData();
    form.append("person", personFile);
    form.append("garment", garmentFile);
    form.append("garmentName", selectedGarment.name || "");
    form.append("garmentCategory", selectedGarment.category || "");
    form.append("fitSize", fitSizeSelect?.value || "M");
    form.append("fitCut", fitCutSelect?.value || "natural");

    const response = await fetch("/api/try-on", { method: "POST", body: form });
    const data = await response.json();
    if (!response.ok) throw new Error(data.detail || data.error || "No se pudo generar la prueba virtual.");

    currentResultUrl = data.resultUrl;
    resultImage.src = currentResultUrl;
    viewResultBtn.disabled = false;
    downloadButton.disabled = false;
    showStageView("result");
    statusMessage.textContent = "¡Tu nuevo look con IA está listo!";
  } catch (error) {
    statusMessage.textContent = error.message;
  } finally {
    aiLoadingOverlay.classList.add("hidden");
    tryButton.textContent = "✦ Generar Prueba Virtual";
    updateInspector();
  }
});

downloadButton.addEventListener("click", async () => {
  if (!currentResultUrl) return;
  try {
    const link = document.createElement("a");
    if (currentResultUrl.startsWith("data:")) {
      link.href = currentResultUrl;
      link.download = "stylia-look-ia.png";
      link.click();
      return;
    }

    const response = await fetch(currentResultUrl);
    const blob = await response.blob();
    link.href = URL.createObjectURL(blob);
    link.download = "stylia-look-ia.png";
    link.click();
    URL.revokeObjectURL(link.href);
  } catch {
    window.open(currentResultUrl, "_blank", "noopener");
  }
});

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});
document.querySelectorAll("#nav a").forEach(link => {
  link.addEventListener("click", () => document.getElementById("nav").classList.remove("open"));
});
