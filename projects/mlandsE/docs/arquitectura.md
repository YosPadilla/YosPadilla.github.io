# Arquitectura y decisiones de diseño

[Volver al proyecto](../README.md)

## Responsabilidades de los componentes

| Componente | Responsabilidad | Límite que debe considerarse |
| --- | --- | --- |
| Power Apps | Formularios, galerías, navegación y acciones por perfil. | La visibilidad de un control no acredita los permisos efectivos sobre el repositorio. |
| Power Fx | Validación, consulta previa, asignación y mensajes de resultado. | Una reconsulta previa no garantiza exclusividad entre dos sesiones. |
| SharePoint | Registros, adjuntos e identidades; listas de guías y de roles. | La correspondencia por correo se resuelve mediante reglas de la aplicación. |
| Power Automate | Avisos por creación y exportación solicitada desde la app. | Guardado, ejecución del flujo y recepción de un correo son verificaciones diferentes. |
| Excel y Office Scripts | Libro con Resumen, Detalle, formato y filtros. | El archivo representa un corte; los filtros de la galería no se envían en la llamada de exportación revisada. |
| Power BI | Análisis por aduana, cliente, origen, transportista y estado. | En la prueba se utilizó actualización manual en Desktop. |

## Dos listas con propósitos distintos

La lista de guías reúne el expediente comercial y sus adjuntos. La lista de roles conserva la identidad corporativa, el perfil y la condición de actividad. La aplicación busca el perfil mediante correo normalizado.

La creación del registro y su asignación son hechos distintos. Por eso el creador no se utiliza como sustituto permanente del comprador responsable. Las acciones posteriores se realizan sobre el ID del elemento existente.

```mermaid
flowchart TD
    R["Roles: identidad, correo y perfil"] --> Q["Consulta del perfil activo"]
    Q --> A["Acciones de Power Apps"]
    A --> G["Guía: ID, referencias y estados"]
    G --> D["Adjuntos del mismo elemento"]
    G --> M["Metadatos de creación, asignación y modificación"]
```

El diagrama expresa responsabilidades lógicas. No atribuye una clave foránea impuesta por SharePoint a la correspondencia de correos.

## Decisiones que sostienen el expediente

1. **Modificar por ID.** El número de guía es la referencia para la persona; el ID selecciona el elemento que se edita o asigna.
2. **Separar referencia y archivo.** La columna de factura facilita búsquedas; el adjunto conserva el documento que la sustenta.
3. **Separar estados.** La condición documental y el avance del despacho responden a preguntas distintas.
4. **Distinguir resultados parciales.** El guardado principal puede terminar antes de otra actualización; el mensaje debe permitir retomar el registro existente.
5. **Separar operación y análisis.** El tablero interno y Power BI pueden consultar conjuntos y cortes diferentes.

## Escala, seguridad y recuperación

La versión examinada configura un límite local de 2000 filas para la recuperación de datos. No equivale a la capacidad total de SharePoint. Las colecciones y expresiones deben validarse contra el origen cuando aumenta el volumen.

El perfil funcional organiza la interfaz. La autorización efectiva requiere revisar listas, adjuntos y reportes con cuentas representativas. Los metadatos de creación y última modificación, junto con la última liberación y su contador, no constituyen por sí solos una bitácora inmutable de todos los eventos.

La integración directa con SAP, sistemas aduaneros y portales de transportistas quedó fuera del alcance descrito. Python, Playwright y FFmpeg se utilizaron como apoyo externo de prueba y demostración; no son el backend de mlandsE.
