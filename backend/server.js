import express from "express";
import dotenv from "dotenv";
import fetch from "node-fetch";
import cors from "cors";
import multer from "multer";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
const upload = multer({ storage: multer.memoryStorage() });

const OPENAI_KEY = process.env.OPENAI_API_KEY || null;
const MODEL = process.env.OPENAI_MODEL || "gpt-4o-mini";

function requireApiKey(req, res, next) {
  if (!OPENAI_KEY) {
    return res.status(400).json({ error: "OPENAI_API_KEY no configurada en el servidor. El modo de generación está desactivado." });
  }
  next();
}

// Endpoint: generate from text
app.post("/generate-plan-text", requireApiKey, async (req, res) => {
  const { brief } = req.body;
  if (!brief) return res.status(400).json({ error: "Falta el parámetro 'brief' (descripción del plano)." });

  const system = `Eres un arquitecto digital que genera planos 2D técnicos. Responde SOLO en JSON con la estructura mencionada.`;
  const messages = [
    { role: "system", content: system },
    { role: "user", content: brief }
  ];

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: 2000,
        temperature: 0.2
      })
    });
    const data = await r.json();
    const text = data.choices?.[0]?.message?.content ?? null;
    if (!text) return res.status(500).json({ error: "Respuesta inesperada del modelo", raw: data });
    // Try parse JSON
    try {
      const json = JSON.parse(text);
      return res.json({ plan: json });
    } catch (e) {
      return res.status(500).json({ error: "No se pudo parsear la respuesta JSON del modelo", raw: text });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error en la solicitud al servicio de IA", details: String(err) });
  }
});

// Endpoint: generate from image + optional text
app.post("/generate-plan-image", upload.single("image"), requireApiKey, async (req, res) => {
  const image = req.file;
  const { brief } = req.body;

  if (!image) return res.status(400).json({ error: "Se requiere un archivo de imagen (campo 'image')." });

  const system = `Eres un arquitecto digital que interpreta dibujos y genera planos 2D en JSON. El cliente sube una foto de un croquis; intenta interpretar muros, puertas, ventanas, cotas y mobiliario. Responde SOLO en JSON.`;
  const userMsg = `Descripción adicional: ${brief || "(sin texto adicional)"} -- Imagen adjunta (binaria). Interpreta la imagen y devuelve JSON con muros, rooms, furniture y dimensions.`;

  const messages = [
    { role: "system", content: system },
    { role: "user", content: userMsg }
  ];

  try {
    const r = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Authorization": `Bearer ${OPENAI_KEY}`
      },
      body: JSON.stringify({
        model: MODEL,
        messages,
        max_tokens: 2000,
        temperature: 0.2
      })
    });
    const data = await r.json();
    const text = data.choices?.[0]?.message?.content ?? null;
    if (!text) return res.status(500).json({ error: "Respuesta inesperada del modelo", raw: data });
    try {
      const json = JSON.parse(text);
      return res.json({ plan: json });
    } catch (e) {
      return res.status(500).json({ error: "No se pudo parsear la respuesta JSON del modelo", raw: text });
    }
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: "Error en la solicitud al servicio de IA", details: String(err) });
  }
});

// Health
app.get("/", (req, res) => res.send({ ok: true, mode: OPENAI_KEY ? "IA activada" : "demo (IA no disponible)" }));

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`iA Arquitecto23 Backend escuchando en :${port}`));
