# Plantilla de onboarding

Base para crear el onboarding de cada cliente nuevo. Ya incluye nombre y email al principio, las preguntas de competidores y servicio prioritario, el grupo Blog y el envío doble (mail por Web3Forms + Google Sheet por `/api/sheets`).

## Crear un onboarding nuevo

1. Copiá esta carpeta con el nombre del cliente, por ejemplo `cp -r plantilla nuevocliente` (ese nombre es la URL: `onboarding.malvec.studio/nuevocliente`). Borrá el `README.md` de la copia.
2. En `index.html`, reemplazá los marcadores:
   - `{{CARPETA}}`: el nombre de la carpeta (aparece en `<base href>` y en `DRAFT_KEY`).
   - `{{CLIENTE}}`: el nombre del cliente como se muestra.
   - `{{SITIO_ACTUAL}}`: el dominio del sitio actual.
3. Poné el logo del cliente en `assets/cliente-logo.png`.
4. Adaptá el trato: la plantilla está en español rioplatense con "ustedes". Para otro país o un cliente en inglés, traducí los textos (no los `name`).
5. Ajustá los ejemplos y preguntas al rubro del cliente si hace falta.

## Reglas para no romper el Sheet

- No cambies ni reordenes `ONBOARDING_FIELDS`: define las columnas q1, q2... de la pestaña `onboarding` (ver `docs/columnas-onboarding.md`).
- Si sacás una pregunta, dejá su nombre en la lista; esa columna queda vacía.
- Si agregás una pregunta, sumá su `name` **al final** de la lista, también en esta plantilla y en `docs/columnas-onboarding.md`, para que todos los clientes sigan usando la misma lista.
- Probá abriendo la página con `?cliente=prueba-malvec`.
