# Ejercicio 1: Listar Usuarios desde API

## Mis Datos
- **Nombre**: Guillermo Martinez
- **Rama**: `feature/listar-usuarios`

## API Utilizada
- **Endpoint original**: `http://192.168.6.25:8080/api/usuarios`
- **Endpoint de desarrollo**: `https://pokeapi.co/api/v2/pokemon?limit=15`
- **Nota**: Se utilizó PokéAPI para desarrollo, simulando usuarios donde cada Pokémon representa un usuario con email generado automáticamente.

## Descripción
Aplicación React que consume una API REST y muestra los usuarios en una tabla con las columnas: **ID, Avatar, Nombre y Email**.

## Tecnologías Utilizadas
- React 18.2.0
- Vite 7.1.7
- Tailwind CSS 4.1.14
- Fetch API para consumo de datos

## Estructura del Proyecto
```
frontend/
├── src/
│   ├── components/
│   │   └── PokemonTable.jsx    # Componente principal con tabla de usuarios
│   ├── App.jsx                 # Componente raíz
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales con Tailwind
├── vite.config.js              # Configuración de Vite + Tailwind
├── package.json
└── index.html
```

## Instalación y Ejecución

### Prerrequisitos
- Node.js (versión 16 o superior)
- npm o yarn

### Pasos para ejecutar localmente

1. **Clonar el repositorio**
```bash
   git clone https://github.com/tuusuario/react-lab.git
   cd react-lab
```

2. **Cambiar a la rama de desarrollo**
```bash
   git checkout feature/listar-usuarios
```

3. **Instalar dependencias**
```bash
   cd frontend
   npm install
```

4. **Configurar la URL de la API** (opcional)
   
   Para usar la API real, editar el archivo `src/components/PokemonTable.jsx` línea 5:
```javascript
   // Cambiar de:
   const response = await fetch("https://pokeapi.co/api/v2/pokemon?limit=15");
   
   // A:
   const response = await fetch("http://192.168.6.25:8080/api/usuarios");
```

5. **Ejecutar el proyecto**
```bash
   npm run dev
```

6. **Abrir en el navegador**
   
   Acceder a: `http://localhost:5173`



## Notas Importantes
- La tabla muestra las columnas: **ID, Avatar, Nombre, Email** 
- El código está preparado para cambiar fácilmente entre PokéAPI y la API real
- Para usar la API real (`http://192.168.6.25:8080/api/usuarios`), solo cambiar la URL en línea 19 del componente `PokemonTable.jsx`

## Capturas de Pantalla
![Tabla de usuarios](docs/images/tabla-usuarios.png)

