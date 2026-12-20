# Tareas

## Memoria permanente del proyecto

- Trabaja desde la raíz del workspace abierto, que es este proyecto; no asumas rutas ni instrucciones de `dia38` o de carpetas padre. Resuelve rutas de forma relativa a esta raíz.
- Antes de cada tarea, consulta esta memoria y los documentos `PLAN.md` y `TASK.md`. Después de verificar el resultado, guarda aquí solo decisiones, convenciones y aprendizajes reutilizables; conserva la información previa y evita datos sensibles o notas temporales.
- Memoria persistente: antes de trabajar, consulta este archivo y `PLAN.md`/`TASK.md`, además de la memoria persistente disponible. Usa `/memories/repo/` para convenciones compartidas del repositorio y `/memories/session/` solo para estado temporal de la conversación. Después de verificar el resultado, conserva en `MEMORY.md` únicamente decisiones reutilizables y evita datos sensibles o notas temporales.
- Coordinación: Emma analiza el diseño y secuencia el trabajo con Timmy (HTML/BEM) y luego Pedro (CSS); Maria implementa JavaScript después de conocer el DOM de Timmy y acuerda con Pedro los estados visuales; Kevin revisa el conjunto integrado y remite hallazgos al especialista correspondiente. Los cambios compartidos se acuerdan y se integran de forma secuencial.
- Contratos entre agentes: Emma registra el alcance visual; Timmy entrega el HTML y las clases BEM reales; Pedro trabaja sobre ese contrato y comunica cambios de selectores; Maria acuerda hooks DOM y clases de estado; Kevin informa hallazgos con archivo, línea y criterio. Ningún agente debe modificar simultáneamente el mismo archivo compartido ni asumir una delegación no realizada.
- Mantén CSS y JavaScript en `css/` y `js/` al crear archivos nuevos, salvo que la estructura existente del proyecto establezca otra convención. No reubiques archivos existentes sin necesidad.

Cada agente añade sus tareas a su sección antes de ejecutarlas. Usa los estados `pendiente`, `en curso`, `completada` o `bloqueada`; anota dependencias, bloqueos y verificaciones cuando corresponda. Marca una tarea como completada solo después de comprobar el resultado.

## Convenciones verificadas

- El sitio se construye en HTML semántico con clases BEM, CSS en `css/` y JavaScript en `js/` solo cuando aporta interacción necesaria.
- El sitio está en la raíz y los recursos visuales proporcionados para la implementación se guardan bajo `assets/`; no se deben referenciar rutas externas ni inventar recursos esenciales.
- No guardar capturas de referencia ni sus rutas de adjuntos en el proyecto. Copiar solo recursos fuente aprobados por el usuario a `assets/`. Donde siga faltando fotografía o render 3D, reservar un contenedor local neutral con etiqueta accesible; no usar imágenes remotas, data URLs ni placeholders que simulen una fotografía.

## Contrato visual Renault Clio Sunset Coast (cuatro referencias)

- Lenguaje común observado: fondo casi negro/morado, paneles carbón-violeta, bordes y sombras suaves, acentos magenta/coral y amarillo/naranja; encabezados display geométricos en mayúsculas, cuerpo sans serif pequeño y espaciado compacto. Estas identificaciones cromáticas y tipográficas son aproximadas; no se dispone de archivos de marca ni fuentes originales.
- Cabecera común oscura con marca textual Renault/Clio Sunset Coast y navegación enlazada entre Inicio, Tecnología, Configurador y Financiación. Resaltar la sección actual. Footer oscuro con columnas de gama/servicios/ayuda y enlaces legales observables; mantener enlaces internos existentes y no crear rutas externas inventadas.
- Referencia Inicio (captura larga): cabecera y hero Clio Sunset Coast; métricas destacadas; bloques de relato Sunset Coast y diseño; mosaicos de estilo/tecnología, vehículo y características; módulos de motorización, cockpit/Multisense, financiación/servicios; cierre/footer. Fotografías visibles en la referencia no están disponibles en el workspace.
- Referencia Tecnología: hero «Inteligencia conectada al ocaso» con datos destacados; mosaicos de «Tu universo digital, integrado sin esfuerzo», «Multi-Sense: el templo de tus emociones», «29 ayudas a la conducción (ADAS)», conectividad/servicios y «Propulsión E-Tech Full Hybrid 145 CV»; CTA final «Experimenta la tecnología en persona». Reproducir la jerarquía, no contenido minúsculo ilegible.
- Referencia Configurador: barra de pasos Exterior, Llantas, Tapicería, Accesorios; precio/cuota en cabecera; secciones numeradas con área visual principal y panel de opciones; muestras de color, modelos de llanta, tapizado, accesorios y barra resumen/acciones al pie. Los controles que se implementen deben cambiar una selección local y exponer selección/importe accesiblemente; no simular reserva, pago, stock ni modelo 3D real.
- Referencia Financiación: hero «Soluciones a tu medida al caer el sol» y cuota destacada; tarjetas Preferente, Crédito clásico y Renting todo incluido; módulo «Configura tu cuota» con variables de entrada/plazo/pago final y resumen; secciones protección/servicios, mantenimiento digital y programa My Renault; CTA final y footer. Cualquier cálculo será demostrativo y claramente orientativo, sin solicitud real de crédito ni envío de datos.
- Imágenes ausentes: cualquier zona fotográfica/render debe conservar proporción y composición como marco de recurso pendiente con etiqueta descriptiva; nunca insertar marcas de terceros, fotografías encontradas en internet ni textos generados que se presenten como oficiales.
- Accesibilidad/responsive: un `h1` por página, landmarks semánticos, enlaces descriptivos, formularios con etiquetas, teclado y foco visible; contraste suficiente, estados no solo por color, `prefers-reduced-motion`; escritorio en dos columnas que apilen en móvil, navegación que envuelva/apile, resumen pegajoso que pase a flujo normal y controles táctiles cómodos. Las capturas son de escritorio y no demuestran el comportamiento en móvil.

## Interfaces implementadas y verificadas

- Hojas comunes: `css/renault.css`; interacciones en `js/renault.js`, incluido con `defer` solo en Configurador y Financiación.
- Contrato DOM para opciones del configurador: `data-config-choice` y `data-config-summary`; el resumen toma el texto de etiquetas visibles y no cambia precios ni provoca transacciones.
- Contrato DOM de financiación: `data-finance-field` y `data-finance-result`; valida entrada local y plazo entero positivo, no envía datos ni estima cuota porque no existen precio y condiciones financieras oficiales.
- Inicio: `assets/favicon_renault.png` es el favicon y el icono de las cuatro cabeceras; `assets/intro_renault.mp4` es el fondo de vídeo de portada a viewport restante bajo el header. El vídeo se reproduce una vez, los textos se revelan al evento `ended` y `prefers-reduced-motion` muestra el contenido sin reproducirlo.
- Las secciones Inicio de relato, diseño, tecnología y motorización comparten `assets/seccion_espiritu.mp4` en una capa sticky de viewport, con el tiempo del vídeo ligado suavemente al progreso de scroll; el avance inverso restaura fotogramas y `prefers-reduced-motion` oculta el vídeo. El servidor de producción debe admitir solicitudes HTTP Range para el seeking de MP4.
- Verificado en navegador local: las cuatro páginas sin overflow a 320/375/768/1024/1440 px, navegación/estilos cargados, estados de selección y validación accesible; formulario no envía datos. La revisión de cuota, fotos originales y comparación pixel-perfect siguen limitadas por ausencia de parámetros y recursos auténticos.
