const garments = [
  { id: "dress-red", name: "Vestido rojo", category: "Vestidos", price: "S/ 89.90", image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=85" },
  { id: "dress-floral", name: "Vestido floral", category: "Vestidos", price: "S/ 79.90", image: "https://images.unsplash.com/photo-1612336307429-8a898d10e223?auto=format&fit=crop&w=500&q=85" },
  { id: "top-white", name: "Top blanco", category: "Tops", price: "S/ 39.90", image: "https://images.unsplash.com/photo-1551163943-3f6a855d1153?auto=format&fit=crop&w=500&q=85" },
  { id: "top-black", name: "Top negro", category: "Tops", price: "S/ 35.90", image: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=500&q=85" },
  { id: "blazer", name: "Blazer beige", category: "Abrigos", price: "S/ 119.90", image: "https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=500&q=85" },
  { id: "jacket", name: "Chaqueta denim", category: "Abrigos", price: "S/ 99.90", image: "https://images.unsplash.com/photo-1543076447-215ad9ba6923?auto=format&fit=crop&w=500&q=85" },
  { id: "jeans", name: "Jeans clásico", category: "Pantalones", price: "S/ 89.90", image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?auto=format&fit=crop&w=500&q=85" },
  { id: "trousers", name: "Pantalón sastre", category: "Pantalones", price: "S/ 94.90", image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=500&q=85" }
];

const personInput = document.getElementById("personInput");
const uploadZone = document.getElementById("uploadZone");
const garmentInput = document.getElementById("garmentInput");
const triggerGarmentUploadBtn = document.getElementById("triggerGarmentUploadBtn");

const photoPreviewWrap = document.getElementById("photoPreviewWrap");
const photoPreview = document.getElementById("photoPreview");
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

// Inspector derecho
const wearingEmpty = document.getElementById("wearingEmpty");
const wearingActive = document.getElementById("wearingActive");
const selectedGarmentThumb = document.getElementById("selectedGarmentThumb");
const selectedGarmentCat = document.getElementById("selectedGarmentCat");
const selectedGarmentName = document.getElementById("selectedGarmentName");
const selectedGarmentPrice = document.getElementById("selectedGarmentPrice");
const garmentSourceBadge = document.getElementById("garmentSourceBadge");
const checkPhoto = document.getElementById("checkPhoto");
const checkGarment = document.getElementById("checkGarment");

// Pestañas híbridas y cámara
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
let currentResultUrl = null;
let customGarmentObjectUrl = null;
let mediaStream = null;
let currentFacingMode = "user";
let activeSourceMode = "upload";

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

  if (!selectedGarment) {
    wearingEmpty.classList.remove("hidden");
    wearingActive.classList.add("hidden");
    garmentSourceBadge.textContent = "Sin elegir";
    garmentSourceBadge.classList.remove("ready");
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
}

let activeCategory = "Todos";
let activeSearchQuery = "";

const hangerStrip = document.getElementById("hangerStrip");
const hangerPrevBtn = document.getElementById("hangerPrevBtn");
const hangerNextBtn = document.getElementById("hangerNextBtn");
const toggleHangerSearch = document.getElementById("toggleHangerSearch");
const hangerSearchWrap = document.getElementById("hangerSearchWrap");
const garmentSearchInput = document.getElementById("garmentSearchInput");

function centerClosetCard(cardElement) {
  if (!hangerStrip || !cardElement) return;
  const targetLeft = cardElement.offsetLeft - hangerStrip.clientWidth / 2 + cardElement.offsetWidth / 2;
  hangerStrip.scrollTo({ left: Math.max(0, targetLeft), behavior: "smooth" });
}

function updateClosetPerspective() {
  if (!hangerStrip) return;
  const stripRect = hangerStrip.getBoundingClientRect();
  const centerX = stripRect.left + stripRect.width / 2;

  document.querySelectorAll(".closet-items .garment-card").forEach(card => {
    if (card.classList.contains("selected")) {
      card.style.transform = "";
      return;
    }
    const rect = card.getBoundingClientRect();
    const cardCenter = rect.left + rect.width / 2;
    const distance = (cardCenter - centerX) / (stripRect.width / 2);
    const clamped = Math.max(-1.2, Math.min(1.2, distance));
    const rotateY = clamped * -14;
    const scale = 1 - Math.min(0.1, Math.abs(clamped) * 0.08);
    card.style.transform = `rotateY(${rotateY.toFixed(1)}deg) scale(${scale.toFixed(3)})`;
  });
}

function renderGarments(category = activeCategory, searchQuery = activeSearchQuery) {
  activeCategory = category;
  activeSearchQuery = searchQuery;
  garmentGrid.innerHTML = "";
  const normalizedQuery = searchQuery.trim().toLowerCase();

  garments
    .filter(item => category === "Todos" || item.category === category)
    .filter(item => !normalizedQuery || item.name.toLowerCase().includes(normalizedQuery) || item.category.toLowerCase().includes(normalizedQuery))
    .forEach(item => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = `garment-card ${selectedGarment?.id === item.id ? "selected" : ""}`;
      card.title = `${item.name} · ${item.price}`;
      card.setAttribute("aria-label", `${item.name} (${item.price})`);
      card.innerHTML = `
        <span class="hanger-hook" aria-hidden="true"></span>
        <div class="garment-hanger-body">
          <img src="${item.image}" alt="${item.name}" loading="lazy">
          <span class="garment-tag-label">${item.name}</span>
          ${selectedGarment?.id === item.id ? '<span class="selected-check">✓</span>' : ""}
        </div>
      `;
      card.addEventListener("click", () => {
        if (customGarmentObjectUrl) {
          URL.revokeObjectURL(customGarmentObjectUrl);
          customGarmentObjectUrl = null;
          garmentInput.value = "";
        }
        selectedGarment = item;
        document.querySelectorAll(".garment-card").forEach(el => {
          el.classList.remove("selected");
          const chk = el.querySelector(".selected-check");
          if (chk) chk.remove();
        });
        card.classList.add("selected");
        card.style.transform = "";
        card.querySelector(".garment-hanger-body")?.insertAdjacentHTML("beforeend", '<span class="selected-check">✓</span>');
        centerClosetCard(card);
        statusMessage.textContent = `Prenda elegida del clóset: ${item.name}.`;
        updateInspector();
      });
      garmentGrid.appendChild(card);
    });

  requestAnimationFrame(updateClosetPerspective);
}
renderGarments();

// Deslizamiento del clóset con flechas, rueda del ratón y arrastre
hangerPrevBtn?.addEventListener("click", () => {
  hangerStrip.scrollBy({ left: -240, behavior: "smooth" });
});
hangerNextBtn?.addEventListener("click", () => {
  hangerStrip.scrollBy({ left: 240, behavior: "smooth" });
});
hangerStrip?.addEventListener("scroll", () => {
  requestAnimationFrame(updateClosetPerspective);
});
hangerStrip?.addEventListener(
  "wheel",
  event => {
    if (Math.abs(event.deltaY) > Math.abs(event.deltaX)) {
      event.preventDefault();
      hangerStrip.scrollLeft += event.deltaY;
    }
  },
  { passive: false }
);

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

  selectedGarment = {
    id: "custom-upload",
    name: file.name,
    category: "Personalizada",
    price: "Tu propia prenda",
    file,
    image: customGarmentObjectUrl
  };

  document.querySelectorAll(".garment-card").forEach(el => {
    el.classList.remove("selected");
    const chk = el.querySelector(".selected-check");
    if (chk) chk.remove();
  });

  statusMessage.textContent = "Tu prenda quedó colgada y lista en el probador.";
  updateInspector();
}
garmentInput.addEventListener("change", e => setCustomGarment(e.target.files[0]));

document.getElementById("removeCustomGarment").addEventListener("click", () => {
  if (customGarmentObjectUrl) URL.revokeObjectURL(customGarmentObjectUrl);
  customGarmentObjectUrl = null;
  garmentInput.value = "";
  selectedGarment = null;
  document.querySelectorAll(".garment-card").forEach(el => {
    el.classList.remove("selected");
    const chk = el.querySelector(".selected-check");
    if (chk) chk.remove();
  });
  statusMessage.textContent = "Prenda quitada. Elige otra del clóset o sube una foto.";
  updateInspector();
  updateClosetPerspective();
});

document.getElementById("categoryTabs").addEventListener("click", event => {
  const button = event.target.closest(".category");
  if (!button) return;
  document.querySelectorAll(".category").forEach(el => el.classList.remove("active"));
  button.classList.add("active");
  renderGarments(button.dataset.category, activeSearchQuery);
});

document.querySelectorAll("[data-filter]").forEach(link => {
  link.addEventListener("click", () => {
    const cat = link.dataset.filter;
    const tab = document.querySelector(`.category[data-category="${cat}"]`);
    if (tab) tab.click();
  });
});

// --- SUBIDA DE FOTO DEL USUARIO ---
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
  statusMessage.textContent = "Fotografía cargada. Ahora elige una prenda del clóset.";
  updateInspector();
}

personInput.addEventListener("change", e => setPhotoFromFile(e.target.files[0]));
uploadZone.addEventListener("dragover", e => { e.preventDefault(); uploadZone.classList.add("dragging"); });
uploadZone.addEventListener("dragleave", () => uploadZone.classList.remove("dragging"));
uploadZone.addEventListener("drop", e => {
  e.preventDefault();
  uploadZone.classList.remove("dragging");
  setPhotoFromFile(e.dataTransfer.files[0]);
});

// --- CÁMARA ---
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

  captureCanvas.toBlob(blob => {
    if (!blob) return;
    personFile = new File([blob], "captura-stylia.jpg", { type: "image/jpeg" });
    photoPreview.src = URL.createObjectURL(personFile);
    stopCamera();
    cameraModeWrap.classList.add("hidden");
    resultStage.classList.add("hidden");
    photoPreviewWrap.classList.remove("hidden");
    retakePhotoBtn.classList.remove("hidden");
    statusMessage.textContent = "Foto capturada. Elige o sube una prenda del clóset.";
    updateInspector();
  }, "image/jpeg", 0.92);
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

// --- EJECUCIÓN TRY-ON CON HUGGING FACE ---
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
      garmentFile = new File([garmentBlob], `${selectedGarment.id}.jpg`, { type: garmentBlob.type || "image/jpeg" });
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
