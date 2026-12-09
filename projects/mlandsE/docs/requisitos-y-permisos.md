# Requisitos y perfiles funcionales

[Volver al proyecto](../README.md)

## Requisitos funcionales

| ID | Necesidad atendida | Criterio de aceptación documentado |
| --- | --- | --- |
| RF-01 | Identidad y perfil | Recuperar el perfil activo y ofrecer sus acciones funcionales. |
| RF-02 | Registro de una operación | Conservar guía, referencias y clasificaciones, y recuperar el expediente. |
| RF-03 | Control documental | Exigir tres adjuntos reconocidos como factura, orden de compra y lista de empaque en la captura ordinaria. |
| RF-04 | Guías pendientes | Asignar y completar el mismo ID; exigir motivo para la liberación. |
| RF-05 | Prevención de duplicados | Consultar la referencia existente y orientar a continuar el expediente. |
| RF-06 | Trazabilidad | Consultar creación, modificación, comprador y datos de liberación disponibles. |
| RF-07 | Comunicación y análisis | Utilizar el repositorio común en avisos, reportes e indicadores. |

## Matriz de acciones de interfaz

| Acción | Administrador | Supervisor | Comprador | Consulta |
| --- | --- | --- | --- | --- |
| Registrar expediente completo | Sí | Sí | Sí | No |
| Editar | Sí | Sí | Propio o asignado | No |
| Tomar un pendiente disponible | Sí | Sí | Sí | No |
| Liberar una guía asignada | Sí | Sí | Si es el asignado | No |
| Cancelar un pendiente sin asignar | Sí | Sí | No | No |
| Consultar detalle y adjuntos | Sí | Sí | Sí | Sí |
| Abrir indicadores y exportar Excel | Sí | Sí | No | No |

Estas acciones dependen también del estado y de la vista seleccionada. La tabla documenta reglas funcionales de la interfaz, no una certificación de los privilegios efectivos de SharePoint.

## Relación con los objetivos académicos

| Objetivo | Trabajo realizado | Evidencia de la memoria |
| --- | --- | --- |
| OE1: analizar proceso y necesidades | Actores, requisitos, reglas, datos y criterios. | Diagnóstico, diccionario, matriz de requisitos y separación de estados. |
| OE2: desarrollar la solución | Aplicación, listas, validación y asignación. | Fórmulas, matriz funcional y capturas del expediente. |
| OE3: implementar reportes y validar | Avisos, Excel, Power BI y recorrido de prueba. | Historiales, capturas, checkpoints y matriz con métodos diferenciados. |

La cobertura funcional y la cobertura de prueba se interpretan por separado. Implementar una regla no sustituye su ensayo bajo perfiles, volumen o simultaneidad.
