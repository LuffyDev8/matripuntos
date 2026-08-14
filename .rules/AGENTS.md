# MATRIPUNTOS - AI DEVELOPMENT RULES

Estas reglas son obligatorias.

Antes de modificar código:

1. Leer .rules/global-rules.md

Si modifica backend:
2. Leer .rules/backend-rules.md

Si modifica frontend:
3. Leer .rules/frontend-rules.md

Después de modificar código:

1. Ejecutar las validaciones correspondientes.
2. Revisar errores TypeScript.
3. Revisar imports.
4. Revisar documentación TSDoc/JSDoc.
5. Verificar que no existan implementaciones relevantes sin documentación.
6. Confirmar que los scripts de ejecución funcionen.

La IA no debe considerar una tarea completa únicamente porque los archivos compilen.

La tarea se considera completa solamente cuando:

- compila
- ejecuta
- cumple arquitectura
- cumple tipado
- cumple reglas de documentación
- tiene pruebas funcionales básicas cuando corresponda