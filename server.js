require("dotenv").config();
const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const HF_SPACE = (process.env.HF_SPACE || "yisol/IDM-VTON").trim();

const uploadDir = path.join(__dirname, "uploads");
fs.mkdirSync(uploadDir, { recursive: true });

const upload = multer({
  dest: uploadDir,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (req, file, cb) => {
    if (!file.mimetype.startsWith("image/")) {
      return cb(new Error("Solo se permiten archivos de imagen."));
    }
    cb(null, true);
  }
});

app.use(express.static(path.join(__dirname, "public")));
app.use("/uploads", express.static(uploadDir));

function resolveSpaceEndpoint(spaceValue) {
  if (spaceValue.startsWith("http://") || spaceValue.startsWith("https://")) {
    return spaceValue;
  }
  const slug = spaceValue
    .replace("/", "-")
    .replace(/[^a-zA-Z0-9-]/g, "-")
    .toLowerCase();
  return `https://${slug}.hf.space`;
}

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    aiConfigured: Boolean((process.env.HF_TOKEN || "").trim()),
    space: HF_SPACE,
    endpoint: resolveSpaceEndpoint(HF_SPACE)
  });
});

function buildGarmentPrompt({ garmentName, garmentCategory, fitSize, fitCut }) {
  const categoryMap = {
    Vestidos: "full body dress, dresses",
    Tops: "upper body top shirt blouse",
    Abrigos: "upper body jacket coat blazer outerwear",
    Pantalones: "lower body trousers pants jeans",
    Personalizada: "fashion clothing garment"
  };

  const fitMap = {
    natural: "natural regular fit",
    entallado: "slim tailored fitted",
    holgado: "oversized relaxed streetwear fit"
  };

  const baseCategory = categoryMap[garmentCategory] || "fashion garment";
  const fitStyle = fitMap[fitCut] || "natural fit";
  const namePart = garmentName ? `${garmentName}, ` : "";
  const sizePart = fitSize ? `size ${fitSize}, ` : "";

  return `${namePart}${baseCategory}, ${sizePart}${fitStyle}, realistic fabric texture and natural lighting`;
}

app.post(
  "/api/try-on",
  upload.fields([
    { name: "person", maxCount: 1 },
    { name: "garment", maxCount: 1 }
  ]),
  async (req, res) => {
    const person = req.files?.person?.[0];
    const garment = req.files?.garment?.[0];

    if (!person || !garment) {
      return res.status(400).json({
        error: "Debes proporcionar tu foto y seleccionar una imagen de prenda."
      });
    }

    const hfToken = (process.env.HF_TOKEN || "").trim();
    if (!hfToken) {
      return res.status(501).json({
        error: "Falta configurar el token de Hugging Face.",
        detail: "Agrega HF_TOKEN en tu archivo .env o en Environment de Render."
      });
    }

    try {
      const { Client } = await import("@gradio/client");

      const personBuffer = fs.readFileSync(person.path);
      const garmentBuffer = fs.readFileSync(garment.path);

      const personBlob = new Blob([personBuffer], { type: person.mimetype });
      const garmentBlob = new Blob([garmentBuffer], { type: garment.mimetype });

      const garmentDescription = buildGarmentPrompt({
        garmentName: req.body?.garmentName,
        garmentCategory: req.body?.garmentCategory,
        fitSize: req.body?.fitSize,
        fitCut: req.body?.fitCut
      });

      const directEndpoint = resolveSpaceEndpoint(HF_SPACE);
      let client;

      try {
        client = await Client.connect(directEndpoint, {
          token: hfToken
        });
      } catch (directErr) {
        console.warn("Conexión directa falló, reintentando con ID del Space:", directErr?.message);
        client = await Client.connect(HF_SPACE, {
          token: hfToken
        });
      }

      const prediction = await client.predict("/tryon", {
        dict: {
          background: personBlob,
          layers: [],
          composite: null
        },
        garm_img: garmentBlob,
        garment_des: garmentDescription,
        is_checked: true,
        is_checked_crop: false,
        denoise_steps: 30,
        seed: 42
      });

      const outputItem = Array.isArray(prediction?.data) ? prediction.data[0] : null;
      const remoteUrl = typeof outputItem === "string" ? outputItem : outputItem?.url;

      if (!remoteUrl) {
        return res.status(502).json({
          error: "Hugging Face no devolvió una imagen válida.",
          detail: "Intenta nuevamente en unos segundos."
        });
      }

      // Descargamos la imagen en el servidor y la convertimos a Data URL para evitar bloqueos CORS al mostrar o descargar
      const imageResponse = await fetch(remoteUrl, {
        headers: {
          Authorization: `Bearer ${hfToken}`
        }
      });

      if (!imageResponse.ok) {
        return res.json({ resultUrl: remoteUrl });
      }

      const contentType = imageResponse.headers.get("content-type") || "image/png";
      const arrayBuffer = await imageResponse.arrayBuffer();
      const base64Image = Buffer.from(arrayBuffer).toString("base64");
      const dataUrl = `data:${contentType};base64,${base64Image}`;

      return res.json({ resultUrl: dataUrl });
    } catch (error) {
      console.error("Error en /api/try-on:", error);
      const rawMessage = error?.message || "No se pudo completar la prueba virtual.";

      if (rawMessage.toLowerCase().includes("quota") || rawMessage.toLowerCase().includes("zerogpu")) {
        return res.status(429).json({
          error: "El motor de IA en Hugging Face está ocupado o alcanzó su cuota gratuita temporal.",
          detail: "Espera 1 minuto y vuelve a presionar Generar Prueba Virtual."
        });
      }

      return res.status(500).json({
        error: "Error al procesar la imagen con Hugging Face.",
        detail: rawMessage
      });
    } finally {
      if (person?.path && fs.existsSync(person.path)) fs.unlinkSync(person.path);
      if (garment?.path && fs.existsSync(garment.path)) fs.unlinkSync(garment.path);
    }
  }
);

app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError && err.code === "LIMIT_FILE_SIZE") {
    return res.status(400).json({ error: "La imagen supera el límite de 8 MB." });
  }
  if (err) {
    return res.status(400).json({ error: err.message || "Error al subir la imagen." });
  }
  next();
});

app.listen(PORT, () => {
  console.log(`Stylia funcionando en http://localhost:${PORT}`);
});
