# Control Financiero del Comité Cívico

Guía completa: docs/DESPLIEGUE.md (puesta en marcha) y docs/RESPALDOS.md (copias de seguridad).

Resumen rápido para probar en tu computadora:
1. Instala Node.js 20 o más nuevo (nodejs.org).
2. Ejecuta en Supabase, en orden: 001_nucleo_financiero.sql y supabase/002 a 006.
3. cp .env.example .env.local y llena las tres claves.
4. npm install y luego npm run dev. Abre http://localhost:3000
