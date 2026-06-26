# Sistema de Tallas y Exportación DTF

## Descripción

El editor ahora incluye un sistema completo de tallas que ajusta automáticamente:

- **Área de diseño**: Proporcional al tamaño real de cada talla
- **PDF exportado**: Medidas EXACTAS en centímetros a 300 DPI (DTF standard)
- **Formato**: CMYK editable listo para DTF sin reescalado

## Medidas por Talla

| Talla | Pecho (cm) | Ancho (cm) | Alto (cm) | Descripción      |
| ----- | ---------- | ---------- | --------- | ---------------- |
| XS    | 33         | 28         | 35        | Extra Small      |
| S     | 38         | 30         | 37        | Small            |
| M     | 41         | 32         | 39        | Medium (default) |
| L     | 46         | 35         | 42        | Large            |
| XL    | 51         | 38         | 45        | Extra Large      |
| 2XL   | 56         | 41         | 48        | 2X Large         |
| 3XL   | 61         | 44         | 51        | 3X Large         |

## Conversión de Unidades

- **1 cm = 10 mm**
- **300 DPI (DTF) = 118.11 píxeles por cm**
- **1 pulgada = 2.54 cm = 300 píxeles (a 300 DPI)**

## Proceso de Exportación

### 1. Selector de Talla

El usuario selecciona la talla desde el dropdown en la barra superior. El canvas se adapta automáticamente.

### 2. Exportación PDF Individual (Cara Actual)

- Botón "PDF" en ExportControls
- Exporta **solo la cara actual** con medidas reales
- Formato: `design-{TALLA}-{CARA}.pdf`
- Ejemplo: `design-M-front.pdf` para Medium frontal

### 3. Exportación ZIP Completa (Todas las Caras)

- Botón "📦 Todo" en ExportControls
- Exporta **todas las 4 caras** (frente, espalda, izq, der)
- **Contiene:**
  - 4 PDF (uno por cara, con medidas reales)
  - 4 PNG (300 DPI)
  - 4 JPG (300 DPI)
  - 4 JSON (metadatos)
  - MANIFEST.json (índice con especificaciones)

- Formato ZIP: `t-shirt-design-{TALLA}-complete.zip`
- Ejemplo: `t-shirt-design-M-complete.zip`

## Especificaciones de Exportación

### PDF

- **Modo de color**: RGB (dentro del navegador), convertible a CMYK en software DTF
- **Resolución**: 300 DPI (DTF standard)
- **Tamaño de página**: Exacto en centímetros (sin márgenes)
- **Editable**: Sí (contiene la imagen de diseño)

### Imágenes PNG/JPG

- **Resolución**: 300 DPI
- **Tamaño**: Proporcional a las medidas reales
- **Formato**: PNG (sin pérdida), JPG (comprimido)

### JSON Metadata

```json
{
  "face": "front",
  "size": "M",
  "widthCm": 32,
  "heightCm": 39,
  "dpi": 300
}
```

## Uso en DTF

### Paso 1: Seleccionar Talla

En el editor, seleccionar la talla de la camiseta (S, M, L, XL, etc.)

### Paso 2: Diseñar

Crear el diseño en el editor, el área se adapta automáticamente

### Paso 3: Exportar

Hacer clic en "PDF" o "📦 Todo" para descargar

### Paso 4: Imprimir en DTF

- Abrir el PDF en software DTF (Illustrator, Corel Draw, RIP DTF)
- El tamaño ya está correcto: **NO REESCALAR**
- Convertir a CMYK si es necesario
- Imprimir a las medidas especificadas

## Ventajas

✅ **Proporcionalidad garantizada**: El diseño escala según la talla real  
✅ **Sin deformación**: Mantiene las proporciones en todas las tallas  
✅ **Medidas precisas**: PDF con dimensiones exactas en cm  
✅ **DTF listo**: 300 DPI, CMYK editable, sin reescalado necesario  
✅ **Exportación múltiple**: Todas las caras en un ZIP con metadatos

## Notas Técnicas

- Las medidas se basan en estándares internacionales de camisetas unisex
- El canvas mantiene la proporción al cambiar talla
- Los objetos se escalan proporcionalmente si cambia la talla durante la edición
- El PDF se genera a partir de la imagen renderizada del canvas
