# mlandsE — Gestión documental y trazabilidad de compras y guías

Proyecto principal del portafolio de **Yoshio Alberto González Padilla**, desarrollado como residencia profesional y proyecto de titulación de Ingeniería en Sistemas Computacionales en el Instituto Tecnológico de Saltillo.

**Power Apps · Power Fx · SharePoint · Power Automate · Excel · Office Scripts · Power BI**

Una guía conecta una compra, sus documentos y la persona que debe atenderla. mlandsE concentra esa relación en un expediente que puede registrarse, asignarse, completarse y consultarse desde distintas áreas.

[Ver la demostración de 4:52](media/mlandsE-demo.mp4) · [Arquitectura](docs/arquitectura.md) · [Pruebas y evidencia](docs/pruebas-y-evidencia.md) · [Manual de usuario](docs/manual-de-usuario.md)

[![Expediente sintético consultado en mlandsE](media/expediente-demo.webp)](media/mlandsE-demo.mp4)

## El problema que atendió

En el proceso de Compras y Logística, una guía podía llegar antes de que se identificara al comprador. La factura, la orden de compra y la lista de empaque podían encontrarse en correos o mensajes distintos. Reconstruir el expediente requería buscar archivos, preguntar por responsables y preparar seguimientos manuales.

La decisión central fue mantener **un mismo registro durante todo el recorrido**, incluso cuando al inicio todavía no se conoce al comprador. El número de guía permite reconocer la operación; el identificador interno de SharePoint permite modificar el elemento correcto.

## Mi aportación

Realicé el análisis de necesidades, la definición de requisitos y reglas de negocio, el diseño de las listas y de la interfaz, la programación en Power Fx, la integración de flujos y reportes y la documentación de pruebas. La implementación fue individual, con revisión de necesidades de las áreas usuarias.

El trabajo de ingeniería incluyó separar estados documentales y operativos, distinguir creador y comprador asignado, tratar fallas posteriores al guardado y reconocer los límites de los conteos y de la escritura simultánea.

[Detalle de la aportación profesional](docs/aportacion-profesional.md)

## Qué permite hacer

| Capacidad | Comportamiento documentado |
| --- | --- |
| Registro y consulta | Capturar la guía, sus referencias y clasificaciones; buscar por prefijo y aplicar filtros. |
| Control documental | Validar exactamente tres adjuntos y reconocer factura, orden de compra y lista de empaque mediante sus nombres. |
| Guías sin comprador | Prerregistrar, tomar y completar el mismo expediente; liberar una asignación con motivo. |
| Trazabilidad | Consultar creación, modificación, comprador y datos disponibles de liberación. |
| Comunicación | Notificar nuevas guías y evaluar condiciones para avisar de pendientes. |
| Reportes | Generar un libro de Excel con Resumen y Detalle mediante Power Automate y Office Scripts. |
| Análisis | Revisar indicadores internos y consultar el modelo analítico en Power BI. |

El diseño contempla **4 perfiles**, **7 requisitos funcionales** y **3 familias documentales**. Estas cifras describen el alcance del sistema; no representan una medición de ahorro.

## Arquitectura

```mermaid
flowchart TD
    U["Cuenta corporativa y perfil"] --> A["Power Apps y Power Fx"]
    A <--> S["SharePoint: guías, roles y adjuntos"]
    S --> F["Power Automate: avisos por creación"]
    A --> X["Power Automate: solicitud de exportación"]
    S --> X
    X --> E["Excel y Office Scripts"]
    S --> B["Power BI: modelo importado"]
```

Power Apps concentra la operación y SharePoint conserva el expediente. Los avisos responden a la creación de registros; la exportación responde a una solicitud. Power BI utiliza un modelo importado: abrir el reporte desde la app no actualiza ese modelo por sí mismo.

[Decisiones de arquitectura y sus límites](docs/arquitectura.md) · [Flujos y estados](docs/flujos-y-estados.md)

## Demostración y evidencia

El video V103 recorre el alta de una guía sintética, la validación documental, el guardado, la recuperación de una factura, los indicadores, Power BI y la exportación a Excel. Corresponde al caso de prueba documentado en noviembre de 2026.

La evidencia respalda la recuperación del expediente, la asociación visible de tres adjuntos, la comparación SHA-256 de una factura y la localización de la guía en Power BI y Excel. La comprobación de la fila de Excel fue **visual**: el detector automatizado no la confirmó.

![Indicadores internos durante la demostración](media/indicadores.webp)

![Guía sintética filtrada en Excel](media/excel-filtrado.webp)

La memoria distingue 15 casos de prueba y sus métodos de comprobación. No todos cuentan con ejecución representativa por perfil: autorización efectiva, concurrencia y volumen requieren ampliar la validación. Tampoco se atribuyen porcentajes de ahorro, retorno económico, disponibilidad garantizada o actualización en tiempo real sin medición.

[Matriz de pruebas y alcance de cada resultado](docs/pruebas-y-evidencia.md) · [Riesgos y continuidad](docs/riesgos-y-limites.md)

## Qué contiene este repositorio

Este es un **caso de estudio documental de una implementación interna**. Incluye la demostración, fotogramas, arquitectura, requisitos, reglas de operación, evidencia y manual. La memoria académica completa es la fuente de síntesis, no un archivo adjunto público a este caso de estudio.

El paquete empresarial `.msapp`, las conexiones del entorno y los documentos operativos originales no se distribuyen aquí. El video muestra un caso sintético dentro de la interfaz empresarial; no debe interpretarse que todos los registros visibles de fondo forman parte de un conjunto público de datos sintéticos.

- [Requisitos y perfiles](docs/requisitos-y-permisos.md)
- [Flujos y estados](docs/flujos-y-estados.md)
- [Manual de usuario](docs/manual-de-usuario.md)
- [Fuentes y alcance de publicación](docs/fuentes-y-alcance.md)
- [Ejemplo ilustrativo de expediente sintético](examples/expediente-sintetico.json)

## Autor

**Yoshio Alberto González Padilla**  
Ingeniería en Sistemas Computacionales · Automatización de procesos · Gestión documental · Análisis de datos

[Portafolio](https://yospadilla.github.io/) · [GitHub](https://github.com/YosPadilla)
