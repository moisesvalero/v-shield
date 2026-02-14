# Guía de Instalación

## Requisitos

- WordPress 6.0+
- PHP 8.0+
- Plugin: Elementor
- Plugin: Custom CSS & JS
- Plugin: WPForms

## Instalación

### 1. Theme
```bash
1. Sube la carpeta `/theme/[nombre-theme]` a `wp-content/themes/`
2. Activa el theme desde Apariencia → Temas
```

### 2. CSS Personalizado
```bash
Opción A: Via Personalizador
1. Apariencia → Personalizar → CSS adicional
2. Copia el contenido de `css/custom-styles.css`
3. Pega y guarda

Opción B: Via plugin Custom CSS & JS
1. Instala plugin "Custom CSS & JS"
2. Crea nuevo CSS para cada archivo en `/css`
3. Copia y pega el contenido
```

### 3. JavaScript Personalizado
```bash
1. Instala plugin "Custom CSS & JS"
2. Por cada archivo .js en `/js`:
   - Crea nuevo JS en el plugin
   - Copia el contenido
   - Guarda
```

## Configuración

1. Importa páginas desde Elementor
2. Configura WPForms para el formulario de contacto
3. Ajusta URLs y enlaces según tu dominio
```

Guarda esto en `v-shield/INSTALLATION.md`

---

## ✅ ESTRUCTURA FINAL COMPLETA
```
v-shield/
├── README.md              ← Descripción del proyecto
├── INSTALLATION.md        ← Guía de instalación (opcional)
├── theme/
│   └── [tu-theme]/        ← Theme completo
├── css/
│   ├── custom-styles.css  ← CSS del Personalizador
│   ├── hero-styles.css    ← CSS del plugin
│   ├── buttons.css        ← CSS del plugin
│   └── ... (más archivos)
├── js/
│   ├── animations.js      ← JS del plugin
│   ├── scroll-effects.js  ← JS del plugin
│   └── ... (más archivos)
└── screenshots/
    ├── homepage.png
    ├── servicios.png
    ├── contacto.png
    └── movil.png
```

