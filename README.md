# 🍕 ComidApp — Tu tienda de snacks favorita

Una aplicación web de e-commerce de snacks desarrollada con **React + Vite**, con diseño colorido y moderno tipo pop-art.

## 🚀 Demo

> Link de Vercel: _[agregar después del deploy]_

## ✨ Funcionalidades

- 🛍️ Catálogo con **8 productos** (snacks colombianos y gourmet)
- 🗂️ **Filtro por categorías** (papas, maíz, dulces, nueces, galletas)
- 🔍 **Buscador en tiempo real** de productos
- 🛒 **Carrito de compras** con contador, agregar/eliminar y vaciar
- 📱 Diseño **responsive** (móvil y escritorio)
- 🎨 Estética **pop-art** colorida y llamativa
- 🧭 **Navbar** con navegación por secciones y menú hamburguesa en móvil

## 🛠️ Tecnologías

| Herramienta | Uso |
|-------------|-----|
| React 18 | UI y manejo de estado |
| Vite | Bundler y dev server |
| JavaScript ES6+ | Lógica de la aplicación |
| CSS3 | Estilos y animaciones |
| Google Fonts | Tipografía (Fredoka One + Nunito) |

## 📦 Componentes

```
src/
├── components/
│   ├── Navbar.jsx       # Barra de navegación con carrito
│   ├── Hero.jsx         # Sección principal de bienvenida
│   ├── ProductCard.jsx  # Tarjeta reutilizable de producto
│   ├── CategoryFilter.jsx # Filtros por categoría
│   ├── Cart.jsx         # Panel lateral del carrito
│   ├── About.jsx        # Sección "Nosotros"
│   └── Footer.jsx       # Pie de página
├── data/
│   └── products.js      # Base de datos de productos
├── App.jsx              # Componente raíz y estado global
└── main.jsx             # Punto de entrada
```

## ⚙️ Instalación local

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/comidapp.git
cd comidapp

# Instalar dependencias
npm install

# Iniciar en desarrollo
npm run dev

# Construir para producción
npm run build
```

## 🌐 Deploy en Vercel

1. Subir el código a GitHub
2. Importar el repositorio en [vercel.com](https://vercel.com)
3. Vercel detecta automáticamente Vite — hacer clic en **Deploy**

## 📊 Créditos

Desarrollado como proyecto académico para la materia de Desarrollo Web.
