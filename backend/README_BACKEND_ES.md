# Backend - iA Arquitecto23 App (ES)

Este servidor Node.js proporciona dos endpoints principales:
- POST /generate-plan-text  -> body: { "brief": "texto descriptivo..." }
- POST /generate-plan-image -> form-data: image file (campo 'image'), opcional 'brief'

IMPORTANTE: añade tu clave de OpenAI en el archivo .env (OPENAI_API_KEY). Si no la tienes, la app funcionará en modo demo mostrando el plano de ejemplo.

# Ejecutar localmente
1. cd backend
2. npm install
3. Copia .env.example -> .env y pon tu OPENAI_API_KEY
4. npm start
