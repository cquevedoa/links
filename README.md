# Carlos Quevedo Arteaga — Links (`cquevedo.ar/links`)

Mini web de enlaces inspirada en el clásico **bento.me** (layout dividido con perfil fijo a la izquierda y grilla modular Bento a la derecha), desplegada en GitHub Pages en **[cquevedo.ar/links](https://cquevedo.ar/links/)**.

## Características

- **Diseño inspirado en bento**: columna de perfil sticky en escritorio, grilla modular de 4 columnas (`1x1`, `2x1`, `1x2`, `2x2`) que se adapta a 2 columnas en móvil sin huecos.
- **Sin dependencias ni build**: HTML + CSS + JavaScript ES Modules puros, carga instantánea y todas las miniaturas optimizadas en `assets/`.
- **Modo claro y oscuro** con persistencia en `localStorage` y botón de **Compartir / Copiar enlace**.
- **100% configurable** desde [`data.js`](data.js).

## Editar o agregar enlaces

Abrí [`data.js`](data.js) y editá el objeto `PROFILE` o la lista `SECTIONS`. Cada tarjeta admite:

- `span`: `'1x1'`, `'2x1'`, `'1x2'` o `'2x2'`
- `variant`: `'featured'`, `'spotify'`, `'social'`, `'map'`, `'letterboxd'`, `'photo'`, `'cover'`, `'horizontal'`, `'compact'` o `'quote'`

## Vista previa local

```sh
python3 -m http.server 8000
```

Abrí `http://localhost:8000`.
