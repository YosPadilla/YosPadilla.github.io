# Pruebas y evidencia disponible

[Volver al proyecto](../README.md)

## Cómo se evaluó

La memoria diferencia ejecución documentada, inspección visual, comparación de archivos y revisión estática. El video es una presentación de un recorrido; sus rótulos no sustituyen las comprobaciones que lo acompañan.

El caso utiliza la guía sintética `DEMO20261126110314` y la ejecución `20261126_110314`. Los puntos de control CP01 a CP06 corresponden a captura, guardado, trazabilidad, Power BI, Excel y ayuda/cierre. Los códigos E identifican archivos de evidencia, no números de figuras.

## Matriz resumida

| ID | Caso | Resultado y método documentado |
| --- | --- | --- |
| P01 | Registro y persistencia | Guardado recuperado en checkpoint y captura. |
| P02 | Nombre documental incorrecto | Caso negativo visible. |
| P03 | Tres familias válidas | Corrección y validación visibles. |
| P04 | Consulta de adjuntos | Tres nombres vinculados a la misma guía. |
| P05 | Recuperación de factura | SHA-256 coincidente entre original y copia recuperada. |
| P06 | Guía en Power BI | Checkpoint y vista por aduana después de actualización manual. |
| P07 | Generación de Excel | Historial y hojas generadas. |
| P08 | Filtro individual en Excel | Una fila visible entre 475; detector DOM sin confirmación. |
| P09 | Aviso de nueva guía | Ejecución de envío y mensaje consultado; recepción por comprobar. |
| P10 | Aviso de pendiente | Condición y estructura visibles; rama omitida en la corrida conservada. |
| P11 | Toma y liberación | Reglas en código; ampliar ejecución por cuentas representativas. |
| P12 | Cancelación lógica | Reglas en código; ampliar prueba por perfil. |
| P13 | Permisos efectivos | Ampliar ensayo con cuentas y acceso directo al repositorio. |
| P14 | Escritura simultánea | Ampliar prueba concurrente y garantías en el origen. |
| P15 | Volumen superior al límite local | Ampliar ensayo de recuperación y reconciliación de totales. |

La tabla no equivale a 15 pruebas aprobadas. Conserva los casos sin ejecución suficiente y el método que respalda cada conclusión.

## Diferencia entre la grabación y las capturas posteriores

La grabación V103 abre una ventana de detalle con campos «Sin información». Esa toma no acredita la recuperación completa de metadatos. La memoria incluye una captura posterior con referencias y fechas visibles; ambas evidencias se conservan con su contexto y no se presentan como una misma versión de interfaz. La portada utiliza la consulta de la guía sintética en la galería.

## Qué demuestran los archivos

- La recuperación posterior permite comprobar que el expediente persistió en el recorrido observado.
- Los nombres visibles sustentan la asociación de los tres adjuntos en ese caso.
- La huella SHA-256 demuestra igualdad de bytes para la factura comparada; no se extrapola a todos los documentos.
- La vista de Excel sustenta una verificación visual aunque el detector automatizado no la confirme.

## Interpretación de las cifras

La memoria conserva distintos cortes: 475 registros en la exportación de prueba; 477 históricos y 44 abiertos en una consulta posterior del tablero interno; 475 guías y 42 abiertas en una vista de Power BI con un periodo seleccionado diferente.

Estas cantidades no constituyen una prueba de sincronización instantánea ni una medición de crecimiento. Compararlas requiere igualar filtros, cortes y actualización. Los tiempos operativos comunicados tampoco se presentan como un experimento antes/después.

## Material público

El video y los tres fotogramas del directorio `media/` corresponden a la demostración V103. La memoria contiene evidencia adicional y conserva los límites de la prueba. Los archivos operativos completos y el paquete de la aplicación no se incorporan al repositorio.
