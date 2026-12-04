# JM Labs — Sitio web del negocio

## Sobre el negocio
JM Labs es una empresa de tecnología que ofrece **páginas web completas para negocios** y **automatizaciones** (ahorro de tiempo, menos tareas repetitivas, más ventas).
- Instagram: @labs_jm
- Clientes objetivo: pequeños y medianos negocios (restaurantes, tiendas, profesionales independientes).
- País: Colombia. Idioma del sitio: español.
- Tono: cercano, claro y profesional. Sin tecnicismos innecesarios.

## Objetivo del sitio
1. Mostrar los servicios (webs y automatizaciones).
2. Servir como muestra de calidad del trabajo de JM Labs.
3. Conseguir contactos: botón de WhatsApp y/o formulario de contacto.

## Secciones propuestas
- Inicio (hero con propuesta de valor y botón de contacto)
- Servicios: páginas web / automatizaciones
- Cómo trabajamos (proceso en pasos)
- Proyectos o portafolio
- Planes o precios
- Preguntas frecuentes
- Contacto (WhatsApp, formulario, Instagram)

No inventar datos, precios, clientes ni estadísticas: dejar marcadores como [PRECIO], [NÚMERO DE WHATSAPP], [PROYECTO 1] para completar después.

## Identidad visual

### Logo
Monograma "JM" en degradado (cian → azul → violeta → magenta) sobre fondo casi negro. Variantes: solo monograma, monograma + "JM LABS", monograma con anillo.

### Tipografía
- Títulos / logotipo: **Syncopate** (Google Fonts), "JM" en 700 y "LABS" en 400, con letter-spacing amplio.
- Texto: una sans legible (por ejemplo Inter o similar).

### Paleta (con roles)
| Rol | Color | Uso |
|---|---|---|
| Fondo | #05050B | Fondo principal oscuro |
| Superficie | #12121F | Tarjetas y secciones |
| Primario | #3F4BFF | Botones y CTAs, siempre con texto blanco |
| Acento | #16CEFF | Destacados, íconos, palabras clave |
| Acento puntual | #FF3CC7 | Muy poco: ofertas o detalles |
| Texto principal | #FFFFFF | Sobre fondo oscuro |
| Texto secundario | #A3A3B8 | Descripciones sobre fondo oscuro |
| Fondo claro | #F5F6FA | Versión clara / secciones claras |

Degradado de marca (solo logo y momentos especiales como el hero):
`#16CEFF 0% → #3F4BFF 45% → #7A3FF5 70% → #FF3CC7 100%`

### Reglas de uso
- No usar el degradado en todo el sitio: reservarlo para logo y piezas clave.
- No poner texto azul (#3F4BFF) ni violeta (#7A3FF5) pequeño sobre el fondo negro: contraste insuficiente.
- Contraste mínimo 4.5:1 en texto.
- Evitar el look "neón/gamer": mucho espacio, tipografía limpia, acentos con moderación.

## Requisitos técnicos
- Responsive (primero móvil).
- Rápido y con buen SEO básico (títulos, descripciones, Open Graph).
- Accesible (botones y enlaces reales, textos alternativos).
- Fácil de desplegar gratis (por ejemplo Vercel o Netlify).

## Commits

Repositorio: https://github.com/jmiguegarcia/jm-labs.git

### Formato de los mensajes
`tipo(alcance): descripción`, en español, en imperativo y en minúscula. Ejemplo: `feat(contacto): agregar formulario`.
- Tipos: `feat` (algo nuevo en el sitio), `fix` (corrección), `style` (cambios visuales), `content` (textos e imágenes), `refactor`, `test`, `docs`, `chore` (configuración y herramientas).
- Alcances: `base`, `marca`, `menu`, `inicio`, `servicios`, `proceso`, `proyectos`, `planes`, `preguntas`, `contacto`, `seo`, `deploy`.

### Reglas
- Cada commit tiene un solo propósito y deja el sitio compilando.
- Orden dentro de una fase: configuración, luego marca y recursos, luego código, luego pruebas y documentación.
- Nunca incluir `dist/`, `node_modules/`, `.angular/`, archivos `.env` ni contraseñas o claves.

### Comando `git-commit`
Cuando el usuario escriba `git-commit`:
1. Revisar `git status`, `git diff` y la rama actual.
2. Responder con un plan, sin ejecutar `git add`, `git commit` ni `git push`. Para cada commit, en orden: el mensaje exacto y los archivos que incluye.
3. Indicar la rama a la que se subiría y avisar de cualquier archivo que no debería subirse o que no se incluye en el plan.
4. Esperar la aprobación del usuario. Solo entonces crear los commits en ese orden y subirlos. Si el usuario pide cambios, actualizar el plan y volver a mostrarlo.
