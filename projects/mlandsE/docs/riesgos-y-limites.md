# Riesgos y continuidad

[Volver al proyecto](../README.md)

La prioridad es cualitativa. Distingue riesgos que pueden afectar acceso, responsabilidad o exactitud de aquellos que requieren comprobar o corregir una etapa. No asigna probabilidades numéricas sin una serie de incidentes.

| Riesgo | Control documentado | Seguimiento propuesto |
| --- | --- | --- |
| R-01: acceso fuera del perfil | Cuatro perfiles funcionales en la interfaz. | Comprobar listas, archivos y reportes con cuentas representativas. |
| R-02: toma simultánea o duplicado | Consulta por guía, edición por ID y reconsulta previa. | Ensayar dos sesiones y definir exclusividad en el origen cuando sea necesaria. |
| R-03: consulta incompleta al crecer | Límite local y origen de los conteos identificados. | Recuperar registros fuera del subconjunto inicial y reconciliar totales. |
| R-04: captura repetida tras falla parcial | Mensajes de resultado diferenciados. | Simular interrupciones y retomar el mismo expediente. |
| R-05: documentos incorrectos | Validación de cantidad y familias. | Ampliar variantes y revisión del contenido por el área responsable. |
| R-06: aviso sin confirmación | Historial del flujo y guía en el mensaje. | Comprobar condición, envío y recepción en casos representativos. |
| R-07: diferencias entre tableros | Cortes y actualización manual documentados. | Igualar filtros, actualizar y contrastar identificadores. |
| R-08: cambios de conexiones o responsables | Dependencias y versiones documentadas. | Acordar mantenimiento y conservar una versión recuperable antes de modificar. |

Las acciones de seguimiento son propuestas; no se convierten en controles implantados por aparecer en esta tabla. La asignación empresarial de responsables no se inventa en el caso de estudio.

## Límites que se conservan explícitos

- La matriz de interfaz no certifica la autorización efectiva del repositorio.
- Refresh, LookUp y Patch en secuencia no constituyen por sí solos una operación atómica.
- La colección del tablero puede quedar limitada por la recuperación local de datos.
- El modelo de Power BI se actualizó manualmente en el caso documentado.
- La última modificación y el último motivo de liberación no equivalen a una bitácora inmutable de todos los cambios.
- No se incluye integración directa con SAP o con sistemas aduaneros.

El seguimiento de una incidencia debe conservar la guía o ID, el componente afectado, la acción, el resultado y la evidencia. Un caso se cierra al registrar un resultado que satisfaga su criterio de aceptación.
