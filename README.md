# 📚 Pokédex Kanto - Proyecto 2 ReactJS

Aplicación web moderna para explorar, filtrar y guardar los 151 Pokémons de la generación original (Gen 1 - Kanto). Construida con React 18, Chakra UI y PokeAPI.

## ✨ Características

- 5 Páginas Funcionales: Inicio, Pokédex, Detalle de Pokémon, Capturados, Favoritos, Contacto
- Búsqueda y Filtrado: Busca por nombre y filtra por tipo en tiempo real
- Ordenamiento: Ordena los Pokémons por número o por nombre
- Sistema de Favoritos: Guarda tus Pokémons favoritos con persistencia en localStorage
- Sistema de Capturados: Mantén un registro de los Pokémons que has capturado
- Formulario Validado: Contacta con validación en tiempo real
- Diseño 100% Responsive: Adaptable para móvil, tablet y desktop
- Dark Theme: Interfaz oscura con acentos rojo/blanco (colores de Pokéball)
- 151 Pokémons: La Pokédex completa de la Generación 1 (Kanto)

## 🎯 Funcionalidades Principales

| Funcionalidad | Estado |
|---|---|
| Web Full Responsive | Implementado con ChakraUI |
| 6 páginas funcionales | Routing con react-router-dom |
| Búsqueda en tiempo real | Filtrado por nombre |
| Filtrado por tipo | Todos los tipos de Gen 1 |
| Ordenamiento | Por número o nombre |
| Sistema de Favoritos | localStorage persistente |
| Sistema de Capturados | Context API |
| useEffect | Carga de datos de PokeAPI |
| API externa | PokeAPI v2 |
| Formulario validado | react-hook-form |
| Componentes reutilizables | PokemonCard, LoadingSpinner, etc |
| useContext | FavoritesContext, CapturedContext |

## 🚀 Inicio Rápido

```bash
npm install
npm run dev
```

Abre http://localhost:5173

## 📁 Estructura del Proyecto

```
src/
├── components/
│   ├── common/
│   │   ├── Header.jsx          # Navegación
│   │   ├── Footer.jsx          # Pie de página
│   │   ├── LoadingSpinner.jsx  # Spinner de carga
│   │   └── ScrollToTop.jsx     # Scroll automático
│   └── pokemon/
│       ├── PokemonCard.jsx     # Tarjeta de Pokémon
│       └── PokemonGrid.jsx     # Grid de Pokémons
├── context/
│   ├── FavoritesContext.jsx    # Contexto de favoritos
│   └── CapturedContext.jsx     # Contexto de capturados
├── pages/
│   ├── Home.jsx                # Página de inicio
│   ├── Catalog.jsx             # Pokédex completa
│   ├── PokemonDetail.jsx       # Detalle de Pokémon
│   ├── Favorites.jsx           # Pokémons favoritos
│   ├── Captured.jsx            # Pokémons capturados
│   └── Contact.jsx             # Formulario de contacto
├── services/
│   └── pokemonApi.js           # Integración con PokeAPI v2
└── main.jsx
```

## 🔧 Stack Técnico

- React 18 + Vite
- Chakra UI (dark theme)
- React Router DOM v6
- React Hook Form
- Axios
- PokeAPI v2 (API externa)
- Framer Motion (animaciones)

## 🌐 Rutas

| Ruta | Descripción |
|---|---|
| `/` | Página de inicio con Pokémons destacados |
| `/catalog` | Pokédex completa con filtros y búsqueda |
| `/pokemon/:id` | Detalles completos de un Pokémon |
| `/captured` | Pokémons que has capturado |
| `/favorites` | Pokémons guardados como favoritos |
| `/contact` | Formulario de contacto |

## 🎨 Diseño

- Color Principal: Rojo Pokéball (#FF0000)
- Tema: Dark mode con acentos rojo/blanco
- Tipografía: Clean y moderna
- Responsive: Optimizado para móvil, tablet y desktop

## 📊 Datos

- Total de Pokémons: 151 (Gen 1 - Kanto)
- Tipos disponibles: 15 tipos nativos de Gen 1
- API: PokeAPI v2 (https://pokeapi.co/api/v2)

## 🎮 Cómo Usar

1. Buscar: Usa el campo de búsqueda para encontrar un Pokémon por nombre
2. Filtrar por tipo: Selecciona un tipo para ver Pokémons específicos
3. Ordenar: Ordena por número de Pokédex o alfabéticamente
4. Favoritos: Haz clic en el corazón para guardar favoritos
5. Capturados: Marca los Pokémons que has capturado
6. Ver Detalles: Haz clic en un Pokémon para ver toda su información

## ⚡ Comandos Disponibles

```bash
npm run dev      # Inicia servidor de desarrollo
npm run build    # Construye para producción
npm run preview  # Vista previa de producción
npm run lint     # Ejecuta linter
```

## 👨‍💻 Autor

Desarrollado por Erik Portillo

Conéctate conmigo:
- 🌐 Portfolio: https://erikportillo.dev
- 🐙 GitHub: https://github.com/erikpm14
- 💼 LinkedIn: https://linkedin.com/in/erik-portillo-modrego
- 📧 Email: portilloerik14@gmail.com

---

Proyecto desarrollado como Proyecto 2 del curso de ReactJS
