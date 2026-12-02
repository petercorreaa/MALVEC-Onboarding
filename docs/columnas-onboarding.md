# Columnas de la pestaña onboarding

Qué es cada columna de la pestaña `onboarding` del Sheet. Las respuestas llegan como `q1`, `q2`... y cada número corresponde siempre al mismo campo del formulario de onboarding, en todos los clientes (lista `ONBOARDING_FIELDS` de `plantilla/index.html`). Si un cliente no tiene una pregunta, esa columna queda vacía. Las casillas con varias opciones llegan unidas por comas.

Además de las q, cada fila trae `formulario` (siempre `onboarding`), `cliente` (el `?cliente=` de la URL; si no viene, el dominio del email o el nombre de la carpeta), `nombre`, `email` y `fecha`.

Las preguntas son las de la plantilla; en cada cliente pueden estar redactadas o traducidas distinto, pero el campo es el mismo.

| Columna | Campo | Pregunta |
|---|---|---|
| q1 | branding_use | ¿Deberíamos usar la identidad de marca actual (logo, colores, tipografías) tal cual para el nuevo sitio web y el contenido de LinkedIn? |
| q2 | branding_current | ¿Tienen un manual de marca o guía de identidad? ¿Está vigente o algo cambió? |
| q3 | branding_keep | ¿Hay algo de la marca actual (colores, tipografías, uso del logo, estilo visual) que quieran mantener intacto? |
| q4 | branding_open | ¿Hay algo de la marca actual que estén abiertos a que refinemos como parte de este proyecto? |
| q5 | ideal_client | ¿Quién es el cliente ideal de [cliente]? |
| q6 | client_pain_points | ¿Cuáles son los tres principales problemas o motivos que llevan a alguien a contratar a [cliente]? |
| q7 | site_goal | ¿Cuál es el objetivo principal del nuevo sitio web? |
| q8 | differentiator | ¿Qué diferencia a [cliente] de otros en su rubro? |
| q9 | site_feel | ¿Cuál de estas opciones describe mejor el estilo y la percepción que debería tener el nuevo sitio web? |
| q10 | site_one_word | Si tuvieran que elegir una sola palabra para describir cómo debería sentirse [cliente] en línea, ¿cuál sería? |
| q11 | site_inspiration | ¿Hay sitios web — de la competencia o no — cuyo estilo y percepción admiren? |
| q12 | site_avoid | ¿Hay algo visualmente de lo que quieran alejarse respecto del sitio actual? |
| q13 | current_likes | ¿Qué les gusta del sitio actual ([sitio actual])? |
| q14 | current_dislikes | ¿Qué no les gusta, o sienten que falta? |
| q15 | keep_pages | ¿Hay páginas o secciones que deban permanecer (ej. la historia de la empresa, el perfil del equipo, el detalle de servicios, la sección de contacto)? |
| q16 | services_structure | Respecto de los servicios actuales, ¿los mantenemos tal cual o revisamos el contenido y la estructura? |
| q17 | pricing_visibility | ¿Prefieren mostrar honorarios/tarifas, o mantenerlos privados con un enfoque de "solicitar presupuesto"? |
| q18 | new_sections | ¿Alguna sección nueva que quisieran agregar (preguntas frecuentes, casos de éxito, perfiles del equipo, novedades)? |
| q19 | lead_process | Una vez que alguien envía el formulario de contacto, ¿cuál es el proceso? ¿Quién da seguimiento y en cuánto tiempo? |
| q20 | integrations | ¿Quieren que el sitio se integre con alguna herramienta (WhatsApp, Calendly para agendar, un CRM, correo electrónico)? |
| q21 | assets | Marquen lo que pueden compartir con nosotros. Lo que falte, lo planificamos juntos. |
| q22 | li_goal | ¿Cuál es el objetivo principal en LinkedIn? |
| q23 | li_audience | ¿A quién deberían dirigirse estas publicaciones? (¿La misma audiencia del sitio web, o diferente?) |
| q24 | li_current | ¿Publican actualmente en LinkedIn? Si es así, ¿qué funcionó o qué no? |
| q25 | li_face | ¿Quién será la "cara" de las publicaciones — la página de la empresa, alguien del equipo, o una combinación? |
| q26 | li_competitors | ¿Con qué 2 o 3 empresas los comparan sus clientes? |
| q27 | li_priority_service | ¿Qué servicio quieren vender más en los próximos meses? |
| q28 | li_feel | ¿Cuál de estas opciones describe mejor cómo deberían verse y sentirse las publicaciones visualmente? |
| q29 | li_inspiration | ¿Hay páginas o cuentas de LinkedIn — de su sector o fuera de él — cuyo estilo de contenido admiren? |
| q30 | li_tone | ¿Cómo debería sonar [cliente] en LinkedIn — formal y con autoridad, cercano y conversacional, o un punto intermedio? |
| q31 | li_topics | ¿Qué temas deberíamos cubrir? (Novedades del sector, consejos para clientes, casos de éxito, detrás de escena, etc.) |
| q32 | li_avoid | ¿Algún tema, término o afirmación que debamos evitar? |
| q33 | blog_status | ¿Tienen blog? ¿Quién lo carga? ¿Hay notas anteriores que podamos aprovechar o linkear? |
| q34 | li_assets | ¿Qué pueden proporcionarnos para convertir en publicaciones? Marquen todo lo que aplique. |
| q35 | li_source | ¿Hay una fuente regular de novedades (nuevos clientes, cambios en el sector, hitos de la empresa) que debamos revisar mensualmente? |
| q36 | li_launch_moment | Para el primer mes, ¿hay algún momento, evento o anuncio del que quisieran sacar provecho en el contenido? |
| q37 | li_approval | ¿Quién debe aprobar las publicaciones antes de que salgan, y cuánto tiempo de revisión deberíamos considerar? |
| q38 | final_notes | ¿Algo más que deberíamos saber antes de empezar? |

Para agregar una pregunta nueva, se suma su campo al final de la lista (q39 en adelante), sin mover las anteriores.
