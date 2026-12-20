# Tareas

## Emma

- [completada] Ampliar el fondo sincronizado hasta Motorización y suavizar el seeking del vídeo, esperando `seeked` entre búsquedas para evitar cancelaciones. Verificado en navegador: cuatro secciones comparten el fondo, el avance y retroceso siguen el scroll con interpolación, reduced motion oculta el vídeo y lo muestra de nuevo al desactivarse; sin overflow horizontal.
- [completada] Copiar el vídeo proporcionado a `assets/` y usarlo como fondo común de las tres secciones indicadas. Sincronizar la posición del vídeo con el desplazamiento vertical (incluido scroll inverso) y validar accesibilidad, reduced motion y dimensiones. Comprobado con servidor HTTP Range: vídeo de 8.04 s avanza/retrocede con el progreso en las tres vistas responsive; en reduced motion se oculta.
- [completada] Añadir revelado progresivo de las cifras durante scroll con opacidad y movimiento sutil; validado estado inicial transparente, revelado al desplazarse, opacidad final visible y fallback sin animación con movimiento reducido.
- [completada] Rehacer las cifras siguiendo la captura: seis datos en cuadrícula 2×3 en escritorio, unidades amarillas, textos secundarios e iconos informativos decorativos; adaptar a una columna en móvil y validar.
- [completada] Al retirar el puntero, animar el degradado solo en la forma de las letras y volver a blanco; dejar `background-clip: text` activo también en estado normal para evitar el bloque rectangular intermedio.
- [completada] Aplicar al hover de “Nuevo Renault” y “Clio” un brillo/transición con el degradado rosa-naranja de “Sunset Coast”; verificar estado visual y movimiento reducido.
- [completada] Añadir favicon junto a marca en las cuatro cabeceras; cambiar intro a vídeo sin bucle que cubra el área de pantalla bajo la cabecera; ocultar textos hasta `ended` y revelarlos con transición. Verificado en navegador HTTP: los cuatro iconos locales cargan; `ended` revela el contenido y finaliza su transición; movimiento reducido muestra textos sin vídeo; en 320/375/768/1440 px no hay overflow y el bloque de cifras comienza bajo el viewport.
- [completada] Añadir favicon Renault y vídeo intro como recursos locales en `assets/`; actualizar la portada de `index.html` con el rótulo, titular y subtítulo manuscrito según la imagen adjunta. El vídeo se pausa y oculta con movimiento reducido. Verificado en navegador HTTP: MP4 reproduciendo (`readyState=4`, `currentTime>0`), favicon/referencias válidas y sin overflow a 320/375/768/1440 px.
- [completada] Analizar las cuatro referencias, registrar el contrato visual en `MEMORY.md` y coordinar la secuencia Timmy → Pedro → Maria → Kevin con dependencias explícitas. Verificación final en navegador y parser: cuatro páginas enlazadas; 20/20 comprobaciones de responsive sin overflow; interacciones y estados accesibles comprobados. Limitaciones conocidas: faltan fotografías auténticas y términos financieros oficiales.

## Timmy

- [completada] Crear las cuatro páginas con landmarks, jerarquía de encabezados, BEM y navegación común; reservar recursos ausentes con marcos accesibles; reportar clases y hooks DOM. Dependencia: contrato de Emma.
- [completada] Enlazar `js/renault.js` con `defer` en Configurador y Financiación tras entrega de Maria. Verificado: una referencia válida antes de `</body>` en cada página, sin cambios a hooks ni clases.

## Pedro

- [completada] Implementar `css/renault.css` responsive con reset, paleta, layouts, foco/estados y marcos visuales; usar clases de Timmy. Dependencia: HTML completado.
- [completada] Corregir overflow a los cinco anchos y ampliar `.mosaico--modalidades` para ocupar toda la fila; medidas 1440/768/375: 1216/728/351 px con tarjetas responsivas y sin overflow.

## Maria

- [completada] Implementar en `js/renault.js` la selección local y resumen accesible del configurador, además de validación local de campos financieros. No se calcula cuota ni hay reserva, pago o envío; dependencias DOM de Timmy y estados acordados con Pedro.
- [completada] Exigir plazo entero positivo, marcando 0, negativos y fracciones como inválidos; comprobado en navegador con limpieza del error al corregirlo.

## Kevin

- [completada] Revisar HTML/BEM, CSS/responsive, JS y accesibilidad; enviar hallazgos concretos de overflow y validación, re-revisar las correcciones y verificar el ajuste de ancho de modalidades. Dependencia: etapas anteriores completadas.
