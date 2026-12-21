# Renault Clio Sunset Coast

Sitio web estático para presentar el Renault Clio Sunset Coast. Está construido con HTML, CSS y JavaScript nativo, y utiliza recursos locales.

## Páginas

- [Inicio](./index.html): portada y presentación del vehículo.
- [Tecnología](./tecnologia.html): modos de conducción, ayudas ADAS y tecnología híbrida.
- [Configurador](./configurador.html): selección de color exterior y llantas con vistas e imágenes locales.
- [Financiación](./financiacion.html): información orientativa y campos de validación local.

## Estructura

```text
.
├── assets/                 # Imágenes, vídeos e iconos
├── css/
│   └── renault.css         # Estilos compartidos y responsive
├── js/
│   └── renault.js          # Interacciones del configurador y validación
├── configurador.html
├── financiacion.html
├── index.html
└── tecnologia.html
```

## Ejecutar localmente

No se necesitan dependencias ni un proceso de compilación. Desde la raíz del proyecto, inicia un servidor estático con Python:

```powershell
py -m http.server 8000
```

Si `py` no está disponible, utiliza `python -m http.server 8000`. Abre [http://localhost:8000](http://localhost:8000) en el navegador.

## Alcance

Las selecciones del configurador son locales y orientativas. La página de financiación no calcula una cuota, no envía datos ni tramita solicitudes, reservas o pagos; su contenido no constituye una oferta financiera.
