# 🔍 Documentación de Logs para Debugging del Sistema Word

## 📋 Resumen

Se han implementado logs detallados y comprehensivos para identificar exactamente qué datos están enviando los inputs del formulario y cómo se están mapeando para el documento Word. Esto te permitirá debuggear cualquier problema con el mapeo de variables.

## 🎯 Ubicación de los Logs

### 1. **Formulario de Documentación** (`src/components/paneladmin/Documentacion.tsx`)
- ✅ Datos completos enviados desde el formulario
- ✅ Análisis detallado de cada campo de input
- ✅ Estado de los checkboxes de pago (true/false)
- ✅ Validación de campos requeridos
- ✅ Mensajes de éxito y manejo de errores

### 2. **Utilidades de Word** (`src/utils/wordUtils.ts`)
- ✅ Datos recibidos del formulario
- ✅ Proceso de formateo de fecha y valor monetario  
- ✅ Evaluación de checkboxes y conversión a "X"
- ✅ Objeto final enviado al template Word
- ✅ Estadísticas del mapeo de datos
- ✅ Preview de cómo aparecerá en el documento
- ✅ Información del archivo generado

## 🚀 Cómo Ver los Logs

### Pasos para Debugging:
1. **Abrir DevTools**: Presiona `F12` en tu navegador
2. **Ir a Console**: Haz clic en la pestaña "Console"
3. **Llenar Formulario**: Completa el formulario de recepción de equipo
4. **Generar Documento**: Haz clic en el botón "Generar"
5. **Observar Logs**: Ve los logs detallados en tiempo real

## 📊 Información Disponible en los Logs

### 📝 Datos del Formulario
```
🔍 ANÁLISIS DETALLADO DE DATOS DEL FORMULARIO:

📋 Información básica del formulario:
  - Número de orden: 000123
  - Fecha: 2024-01-15 (length: 10)
  - Valor de ingreso: 150000 (length: 6)

👤 Datos del cliente desde inputs:
  - Nombre: Juan Pérez
  - Identificación: 12345678
  - Teléfono: 3001234567
  - ...

🔧 Datos del equipo desde inputs:
  - Tipo: Hidrolavadora
  - Marca: KARCHER
  - Modelo: K3 Premium
  - ...

💰 Estados de pago desde checkboxes:
  - Pagó (checkbox): true (tipo: boolean)
  - Debe (checkbox): false (tipo: boolean)
  - Garantía (checkbox): false (tipo: boolean)
```

### 🔄 Proceso de Mapeo
```
🔄 INICIANDO PROCESO DE MAPEO...

📊 VALIDACIÓN DE DATOS DE ENTRADA:
  • Fecha raw: 2024-01-15 (tipo: string)
  • Valor raw: 150000 (tipo: string)
  • Pago object: {pago: true, debe: false, garantia: false}

🔧 APLICANDO FORMATOS...
  • Fecha formateada: 15/01/2024
  • Valor formateado: $ 150.000

🗺 EVALUANDO CHECKBOXES:
  • Checkbox "pago": true → X
  • Checkbox "debe": false → 
  • Checkbox "garantia": false → 
```

### 🎯 Objeto Final para Template
```
📤 Variables que serán enviadas a docx-templates:
  ✅ {fecha}     → "15/01/2024"
  ✅ {valor}     → "$ 150.000"
  ✅ {pago}      → "X"
  ⚪ {d}         → [vacío/sin marcar]
  ⚪ {g}         → [vacío/sin marcar]

📊 ESTADÍSTICAS DEL MAPEO:
  • Total de variables: 5
  • Con datos: 3
  • Vacías: 2

🗘 PREVIEW DEL DOCUMENTO:
  • Fecha en documento: 15/01/2024
  • Valor en documento: $ 150.000
  • Casilla "Pagó": ☑️ Marcada
  • Casilla "Debe": ☐ Sin marcar
  • Casilla "Garantía": ☐ Sin marcar
```

### 📄 Generación del Documento
```
🎉 Documento generado exitosamente por docx-templates
📏 Tamaño del buffer generado: 15234 bytes

📥 DESCARGA DE ARCHIVO:
  • Nombre del archivo: Formato_Hidrolavadora_000123_2024-01-15.docx
  • Tamaño del blob: 15234 bytes
  • Tipo MIME: application/vnd.openxmlformats-officedocument.wordprocessingml.document

🔍 Variables utilizadas en el documento:
  • {fecha} = 15/01/2024
  • {valor} = $ 150.000
  • {pago} = X
```

## 🛠 Logs de Manejo de Errores

### Errores de Validación
```
⚠️ Error de validación detectado
Campos faltantes: ["Nombre del cliente", "Valor de ingreso"]
```

### Errores del Sistema
```
❌ ERROR EN GENERACIÓN DE DOCUMENTO
🔍 DETALLES DEL ERROR:
  • Mensaje: No se pudo cargar el template
  • Stack: [stack trace completo]
  • Nombre: NetworkError
```

## 📋 Variables del Template Word

El sistema mapea únicamente las siguientes variables que existen en el template:

| Variable | Descripción | Ejemplo |
|----------|-------------|---------|
| `{fecha}` | Fecha de recepción formateada | 15/01/2024 |
| `{valor}` | Valor en pesos colombianos | $ 150.000 |
| `{pago}` | Checkbox "Pagó" | X o vacío |
| `{d}` | Checkbox "Debe" | X o vacío |
| `{g}` | Checkbox "Garantía" | X o vacío |

## 🔧 Correcciones Implementadas

- ✅ **Corregido error de tipeo** en configuración de docx-templates
- ✅ **Agregado `noSandbox: true`** para mejor compatibilidad
- ✅ **Logs comprehensivos** en cada etapa del proceso
- ✅ **Validación de tipos** de datos recibidos
- ✅ **Manejo detallado de errores**

## 📞 Solución de Problemas

### Si las variables aparecen como `undefined`:
1. Revisa los logs del formulario para ver qué datos se están enviando
2. Verifica el mapeo en los logs de wordUtils
3. Confirma que las variables coinciden con las del template

### Si no se genera el documento:
1. Verifica que el template existe en `public/documentos/`
2. Revisa los logs de error para detalles específicos
3. Confirma que todos los campos requeridos están llenos

### Si los checkboxes no aparecen marcados:
1. Verifica en los logs el valor de cada checkbox (debe ser `true`)
2. Confirma que se está enviando "X" para los checkboxes marcados
3. Revisa que las variables `{pago}`, `{d}`, `{g}` estén en el template

## 🚀 Testing

Se incluyen scripts de testing para verificar el mapeo:
- `scripts/test-word-mapping.js` - Test básico de mapeo
- `scripts/test-checkbox-scenarios.js` - Test de diferentes escenarios
- `scripts/demo-logs.js` - Demo de los logs implementados

Ejecuta: `node scripts/test-word-mapping.js` para probar el mapeo.

---

## 🎯 Resultado Final

Con estos logs implementados, tendrás **visibilidad completa** de:
- ✅ **Datos exactos** de cada input del formulario
- ✅ **Proceso de mapeo** paso a paso  
- ✅ **Variables finales** enviadas al template Word
- ✅ **Estado de checkboxes** y su conversión
- ✅ **Información detallada** de errores
- ✅ **Estadísticas** del proceso completo

Los logs te permitirán identificar rápidamente cualquier problema y asegurar que el mapeo de datos funcione perfectamente con tu template Word.