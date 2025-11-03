# iA Arquitecto23 App (ES) - Guía rápida

## Qué incluye
- App React (frontend) + Node/Express (backend)
- Endpoints: /generate-plan-text y /generate-plan-image
- Plano demo 8x12 m cargado de inicio
- Ajustes: logo, tema, idioma, API Key (guardada en localStorage)

## Ejecución local
1. Asegúrate de tener Node.js (LTS) instalado.
2. Descomprime el ZIP.
3. Abrir 2 terminales.

Frontend:
```bash
cd iA_Arquitecto23_App_v1.0/frontend
npm install
npm run dev
```

Backend:
```bash
cd iA_Arquitecto23_App_v1.0/backend
npm install
cp .env.example .env
# Edita .env y pon tu OPENAI_API_KEY si quieres habilitar IA real
npm start
```

La app se abrirá en http://localhost:5173 (o el puerto que indique Vite).

## Despliegue en Render + Netlify
- Backend: subir carpeta `backend` a Render (usa render.yaml)
- Frontend: subir carpeta `frontend` a Netlify (usa netlify.toml)
