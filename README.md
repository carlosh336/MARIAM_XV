# Invitación XV Años — Mariam (propuesta, estilo tira cómica)

## Datos que faltan (js/script.js, bloque CONFIGURACIÓN)
- `EVENT_DATE`: fecha y hora, ej. `'2027-03-20T13:00:00-06:00'` (activa la fecha, la cuenta regresiva y los textos).
- `MASS_TIME`: hora de la misa (opcional).
- `RSVP_WHATSAPP`: número para confirmaciones (`52` + 10 dígitos).
- `MAPS_MASS` / `MAPS_PARTY`: enlaces exactos de Google Maps.
- `GALLERY`: fotos para la galería, ej. `['images/foto-01.jpg']` (vacío = sección oculta).

## Imágenes de Snoopy
Colócalas en `images/snoopy/` con los nombres indicados en `images/snoopy/LEEME.txt` (portada, inicio, fondo-1…5, pie, volando-1…4). Aparecen solas.

## Fotos
- `images/foto-portada.jpg`: si existe, reemplaza la ilustración de la casita en la portada.

## Paletas
Se cambian con `data-theme` en `<body>` (index.html) o abriendo la página con `?tema=`:
`azul` (predeterminada), `rosa`, `lila`, `salvia`. Los colores están al inicio de `css/style.css`.

## Música
`audio/cancion.mp3` (Stand By Me). Para cambiarla, reemplaza el archivo conservando el nombre.

## Publicar
git init · git add . · git commit -m "Invitación XV Mariam" · git branch -M main · git remote add origin <URL> · git push -u origin main
Luego en GitHub: Settings → Pages → rama main / root.
