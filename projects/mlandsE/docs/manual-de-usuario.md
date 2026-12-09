# Manual resumido de usuario

[Volver al proyecto](../README.md) · [Ver el recorrido](../media/mlandsE-demo.mp4)

Las acciones disponibles dependen del perfil, la vista y el estado del expediente. El acceso empresarial requiere una cuenta autorizada; este repositorio documental no despliega la aplicación corporativa.

## Acceso y pantalla principal

1. Abra mlandsE con la cuenta corporativa y compruebe el nombre y el rol del encabezado.
2. Seleccione la vista: Todos los registros, En seguimiento, Cerrados, Mis registros o Pendientes por tomar.
3. Escriba el inicio de la guía, proveedor o factura en la búsqueda. Aplique fechas, comprador o aduana según los controles visibles; revise la ordenación y el número de registros visibles.
4. Para ampliar una consulta, retire criterios que puedan excluirla. Una ausencia en una vista filtrada no demuestra eliminación.

## Botones y controles

| Control | Uso |
| --- | --- |
| Nuevo registro | Captura ordinaria de una operación y su documentación. |
| Registrar guía pendiente | Prerregistro cuando todavía no se conoce al comprador. |
| Información | Consulta de referencias, responsables y metadatos. |
| Lápiz | Edición cuando el perfil y el estado lo permiten. |
| Clip | Consulta de los adjuntos del elemento seleccionado. |
| Indicadores | Seguimiento agregado dentro de Power Apps. |
| Exportar Excel | Solicitud del libro y espera del vínculo. |
| Ayuda | Guía rápida integrada en la aplicación. |

## Registrar y validar documentos

1. Seleccione Nuevo registro y capture guía, referencias y clasificaciones requeridas.
2. Prepare factura, orden de compra y lista de empaque. Use el número real de guía en los nombres recomendados `GUIA_INVOICE.pdf`, `GUIA_PO.pdf` y `GUIA_PL.pdf`.
3. Adjunte exactamente tres archivos y revise el indicador documental. Si un nombre no se reconoce, retire ese adjunto y agregue el correcto sin abandonar la captura.
4. Guarde, espere el resultado y localice la guía para comprobar la operación. Si existe, continúe el mismo registro.
5. Si se confirma el guardado principal y falla una actualización posterior, vuelva a abrir el expediente antes de repetir el alta.

La aplicación reconoce nombres y cantidad. El área responsable comprueba el contenido comercial de los documentos.

## Consultar datos y adjuntos

Localice la guía y compruebe su número. Abra información para revisar sus referencias y metadatos. Utilice el clip para abrir el documento requerido. La consulta no exige volver a capturar el expediente.

## Prerregistrar, tomar y liberar

1. Administrador o Supervisor registra una guía pendiente y, si dispone de ella, una referencia para identificar la compra.
2. Confirme el resultado de Guardar y notificar compradores. El registro y la recepción del aviso se verifican por separado.
3. El comprador reconoce la operación en Pendientes por tomar y selecciona Tomar. Después completa el mismo expediente desde Mis registros.
4. Si ya no está disponible, atienda el mensaje sin crear una guía paralela.
5. Si la asignación fue incorrecta y el estado permite liberar, utilice Liberar guía, indique el motivo y confirme su regreso a pendientes.

## Cancelar un pendiente

Administrador o Supervisor puede cancelar un pendiente sin comprador mediante el control Eliminar e indicando el motivo. La implementación conserva el elemento y modifica sus estados: es una cancelación lógica. La liberación corresponde a una asignación incorrecta y cumple otra función.

## Indicadores y reportes

1. Abra Indicadores con un perfil autorizado y revise volumen, condición documental y antigüedad junto con el corte mostrado.
2. Solicite Exportar Excel. Use Resumen para indicadores y Detalle para filtrar operaciones. Los filtros de la galería no se transmiten en la llamada de exportación examinada.
3. Abra el recurso de Power BI y ajuste periodo y aduana. Abrirlo no refresca el modelo. Si falta una guía reciente, compruebe filtros y el procedimiento de actualización.

## Atención de incidencias

Conserve guía, mensaje y acción. Compruebe primero si el elemento ya existe. Para un aviso o reporte sin resultado, solicite revisar la ejecución correspondiente antes de repetir el alta. Consulte Ayuda para las instrucciones integradas y cierre la ventana para volver a la galería.
