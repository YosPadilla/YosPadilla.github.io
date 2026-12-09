# Flujos y estados del expediente

[Volver al proyecto](../README.md)

## Registro ordinario

El comprador captura una operación que le corresponde, agrega referencias comerciales y adjunta las tres familias documentales. La aplicación comprueba cantidad y nomenclatura antes del envío. La validación del contenido comercial o fiscal sigue correspondiendo al área responsable.

Los nombres recomendados utilizan la guía como prefijo: `GUIA_INVOICE.pdf`, `GUIA_PO.pdf` y `GUIA_PL.pdf`. Invoice significa factura; PO, orden de compra; PL, lista de empaque. La memoria también documenta alias reconocidos por la fórmula.

Antes de crear otra guía se consulta una coincidencia. Al editar se excluye el propio ID de la comparación. Durante el envío se evita repetir la solicitud desde el mismo botón.

## Una guía pendiente conserva su identidad

```mermaid
stateDiagram-v2
    state "Pendiente de comprador" as Pendiente
    state "Documentos cargados" as Documentos
    [*] --> Pendiente: Prerregistro
    Pendiente --> Asignada: Tomar
    Asignada --> Documentos: Completar expediente
    Asignada --> Pendiente: Liberar con motivo
    Pendiente --> Cancelada: Cancelación lógica autorizada
```

La toma vuelve a consultar el registro para comprobar que siga disponible y sin responsable. Después asigna al comprador y conserva el mismo ID. La liberación devuelve una asignación incorrecta a pendientes y registra el último motivo y el contador. La cancelación lógica conserva el elemento y expresa por qué deja de estar disponible.

El diagrama resume la ruta de pendientes; no pretende representar todos los modos de alta de la aplicación.

## Estado documental y avance operativo

`EstadoCarga` describe responsabilidad e integridad documental: pendiente, asignada, documentos cargados o cancelada. `Estatus` registra el avance operativo: registrado, en proceso de despacho, cerrado o cancelado.

Una guía puede tener documentos cargados y seguir en despacho. Completar archivos no implica cerrar automáticamente la operación. Las categorías operativas se capturan de manera independiente.

## Avisos y exportación

| Integración | Inicio | Producto | Alcance de la evidencia |
| --- | --- | --- | --- |
| Aviso de nueva guía | Creación en SharePoint | Correo con referencias del expediente | Historial de envío y contenido consultado. La recepción necesita evidencia adicional. |
| Aviso de pendiente | Creación y evaluación de origen/estado | Solicitud de identificación al comprador | Estructura y condición visibles; una rama omitida no acredita envío. |
| Exportación | Solicitud desde Power Apps | Libro Excel y vínculo de respuesta | Ejecución del flujo y hojas Resumen–Detalle documentadas. |

Los flujos convergen en el expediente compartido. No se presentan como una cadena en la que un aviso deba ejecutar al siguiente. Si un correo falla, primero se consulta el registro y la ejecución; repetir la captura puede generar un duplicado.

## Tratamiento de fallas

La aplicación distingue una falla del formulario de una falla posterior a un guardado confirmado. En este último caso se retoma el elemento existente. La reconsulta previa reduce decisiones sobre datos antiguos, pero no demuestra una transacción atómica ni exclusión mutua entre sesiones.
