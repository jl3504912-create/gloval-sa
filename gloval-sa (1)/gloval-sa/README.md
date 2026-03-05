# GLOVAL SA — Fanpage Web
**Empresa de Seguridad Integral**

## 🗂 Estructura del proyecto

```
gloval-sa/
├── index.html              ← Página principal
├── assets/
│   ├── css/
│   │   └── styles.css      ← Estilos custom + variables de color + modo día
│   ├── js/
│   │   └── main.js         ← Lógica: modo día, cursor, animaciones, form
│   └── img/                ← Carpeta para imágenes (vacía, lista para agregar)
└── README.md
```

## 🎨 Paleta de colores
| Variable CSS       | Color        | Uso principal          |
|--------------------|--------------|------------------------|
| `--negro-mate`     | `#141414`    | Fondo base modo noche  |
| `--azul-rey`       | `#1a3fc4`    | Botones, acentos       |
| `--amarillo`       | `#f5c400`    | Highlights, títulos    |
| `--blanco`         | `#f0f0f0`    | Texto principal        |

## ⚡ Funcionalidades incluidas
- ✅ **Modo Día/Noche** con persistencia en `localStorage`
- ✅ **Cursor personalizado** con efecto lag animado
- ✅ **Navbar responsive** con menú hamburguesa
- ✅ **Scroll reveal** con IntersectionObserver
- ✅ **Contadores animados** en la sección hero
- ✅ **Partículas flotantes** generadas por JS
- ✅ **Efecto glitch** en título hero
- ✅ **Formulario simulado** con feedback visual
- ✅ **Hover effects** en tarjetas de servicios
- ✅ **Tailwind CSS** vía CDN (configuración extendida)

## 🚀 Cómo abrir en VSCode
1. Abre la carpeta `gloval-sa/` con **File → Open Folder**
2. Instala la extensión **Live Server** (ritwickdey.liveserver)
3. Clic derecho en `index.html` → **Open with Live Server**
4. Se abre en `http://127.0.0.1:5500`

> No requiere build ni dependencias npm. Todo funciona directo en el navegador.
