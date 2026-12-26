# Tarjetas Febrero · Edición San Valentín 2027

Plataforma de **10 tarjetas digitales interactivas** para el Día de los Enamorados (14 de febrero), lista para compartir por enlace o código QR y preparada para **florerías, chocolaterías, tiendas de regalos, peluches y desayunos sorpresa**.

## Experiencias incluidas
1. **Disparo «biu» · TE AMO** (`biu-te-amo/index.html`) — Personaje doodle dibujado a mano, 63 corazones vectoriales, explosión a `TE AMO` + corazón hueco, modo horizontal para celular y efectos de sonido sincronizados.
2. **Árbol del Amor** — Semilla interactiva, árbol botánico en Canvas con corazones y flores, carta con efecto máquina de escribir, contador en tiempo real, modo horizontal y efectos de sonido.
3. **Carta Especial** — Sobre lacrado con sello dorado que se abre al tocarlo.
4. **Esfera de Amor** — Cúpula de cristal con nieve dorada en Canvas y recuerdos.
5. **Jardín de Rosas** — Conservatorio botánico nocturno con floración progresiva.
6. **Sé mi Valentín** — Invitación *letterpress* interactiva con pase de *Cita Confirmada*.
7. **Calendario 14** — Almanaque de febrero con 14 ventanillas interactivas.
8. **Polaroids** — Álbum analógico con soporte para fotos reales y giro 3D.
9. **Cajita Musical** — Caja de terciopelo con 3 melodías sintetizadas (Web Audio API).
10. **Cuponera** — Talonario de vales dorados con velo deslizable y sello *CANJEADO*.

## Estructura
- `index.html` — Página principal comercial (incluye sección para florerías y negocios).
- `catalogo.html` — Colección filtrable de las 10 tarjetas.
- `crear.html` — Editor guiado en 7 pasos con vista previa en vivo y generador de enlaces (`?d=...`).
- `tarjeta.html` — Visor inmersivo de las experiencias (compatible con música opcional y sello de negocio).
- `biu-te-amo/index.html` — Versión independiente de un solo archivo de *Disparo «biu» · TE AMO*.
- `js/config.js` — Configuración central de marca, redes y white-label.
- `js/cards-data.js` — Metadatos, plantillas SVG y codificación UTF-8 segura en URL.
- `js/music.js` — Motor de melodías sintetizadas (Web Audio API, sin dependencias externas).
- `js/decor.js` — Onda superior decorativa, luces cálidas y lluvia de corazones.
- `css/styles.css` — Sistema de diseño editorial.

## Uso y despliegue
No requiere compilación ni base de datos. Abre `index.html` en tu navegador o despliega la carpeta directamente en **Vercel**, **Netlify** o **GitHub Pages**.
