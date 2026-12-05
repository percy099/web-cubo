# CUBO — Piensa en forma.

Landing page de [CUBO](https://wa.me/51920768860), distribuidor oficial de Lenovo en Perú. Equipamiento tecnológico pensado, no improvisado: cinco perfiles claros, hardware certificado y la decisión correcta — no diez similares.

## Secciones

1. **Hero** — titular, lede y selector de audiencia (Personal / Business).
2. **Quiz** — 4 preguntas que recomiendan uno de 5 perfiles de laptop (Essential, Performance, Gamer, Designer, Programmer).
3. **Soluciones** — Personal (B2C) vs Business (B2B), con perfiles filtrados por audiencia.
4. **Lenovo** — bloque de distribuidor oficial.
5. **Equipo** — las 6 personas detrás de CUBO.
6. **Contacto** — formulario que abre WhatsApp pre-llenado.

## Stack

Sitio estático sin paso de build:

- HTML + CSS plano (`index.html`, `styles.css`).
- React 18 y ReactDOM cargados desde `unpkg.com`.
- JSX transpilado en el navegador con Babel Standalone.
- Tres componentes en archivos `.jsx` separados: `cube.jsx`, `quiz.jsx`, `app.jsx`.

No hay `package.json`, ni bundler, ni tests.

## Ver el sitio en local

Necesitas un servidor HTTP porque los `<script type="text/babel" src="...">` no pueden cargarse vía `file://` por restricciones CORS del navegador.

Desde la raíz del proyecto, cualquiera de estos sirve:

```bash
# Python 3
python3 -m http.server 8000

# Node (si tienes npx)
npx serve .

# PHP
php -S localhost:8000
```

Luego abre <http://localhost:8000/>.

## Estructura

```
.
├── index.html        # Entrada — carga React/Babel y los .jsx
├── app.jsx           # Composición de la página + Quiz/Soluciones/Equipo/Contacto
├── quiz.jsx          # Lógica y datos del quiz de perfiles
├── cube.jsx          # Logo (CuboMark)
├── styles.css        # Estilos globales
└── assets/           # Logos e imágenes del equipo
    ├── cubo-isotype.png
    ├── cubo-isotype-light.png
    ├── lenovo-logo.png
    └── team/
```

## Editar contenido

| Quieres cambiar… | Archivo |
|---|---|
| Titular / lede / CTAs | `app.jsx` |
| Preguntas o perfiles del quiz | `quiz.jsx` |
| Lista del equipo | `app.jsx` (constante `TEAM`) |
| Líneas / perfiles (nombre, descripción, precio, audiencias) | `products.jsx` (constante `LINEAS`) — única fuente, la usan Productos, Quiz y Soluciones |
| Precio de cada línea | Se calcula solo, desde las laptops de `PRODUCTS` en `products.jsx` (`lineaPriceRange`) — no se edita a mano |
| Número de WhatsApp / email / horario | `app.jsx` (busca `wa.me/51920768860` y `hola@cubo.pe`) |
| Colores / tipografía / espaciados | `styles.css` (paleta en `:root` al inicio) |

## Despliegue

Pensado para **GitHub Pages**:

1. Sube el contenido del repo a una rama (típicamente `main`).
2. Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `/ (root)`.
3. En ~1 min queda disponible en `https://<usuario>.github.io/<repo>/`.

Para dominio propio, agrega un archivo `CNAME` con el dominio en la raíz.

## Licencia

© CUBO 2026 · Distribuidor oficial Lenovo · Lima, Perú
