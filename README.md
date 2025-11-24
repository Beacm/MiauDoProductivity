# MiauDo - Sistema de Productividad Personal

MiauDo es una aplicación web de productividad inspirada en sistemas operativos modernos que te ayuda a organizar tus proyectos, tareas, calendario y más en una interfaz intuitiva y atractiva.

## ✨ Características Principales

### 🗂️ Gestión de Proyectos
- **Organización completa**: Crea y gestiona proyectos con tareas y subtareas
- **Seguimiento de progreso**: Barras de progreso visuales para cada proyecto
- **Código de colores**: Asigna colores únicos a tus proyectos para mejor organización
- **Filtros avanzados**: Filtra por estado (todos, hoy, semana, mes, vencidos, completados, en proceso, sin empezar)

### 📅 Calendario Inteligente
- **Vista mensual completa**: Visualiza todas tus tareas en un calendario interactivo
- **Tooltips informativos**: Pasa el cursor sobre los días para ver detalles de tareas
- **Navegación intuitiva**: Cambia entre meses fácilmente
- **Indicadores visuales**: Días con tareas se destacan automáticamente

### ⏱️ Temporizador Pomodoro
- **Técnica Pomodoro**: 25 minutos de enfoque + 5 minutos de descanso
- **Seguimiento de sesiones**: Registra tus sesiones completadas y tiempo total de estudio
- **Configuración personalizable**: Ajusta tiempos de enfoque y descanso
- **Barra de progreso**: Visualiza el avance de cada sesión

### 🧮 Calculadora
- **Interfaz elegante**: Diseño moderno y responsive
- **Operaciones básicas**: Suma, resta, multiplicación, división
- **Funcionalidades adicionales**: Clear, clear entry, backspace

### 🎵 Reproductor de Música
- **Interfaz minimalista**: Diseño limpio centrado en la música
- **Controles básicos**: Play, pause, siguiente, anterior
- **Información de pista**: Muestra título y artista actual

### 🌤️ Clima en Tiempo Real
- **Búsqueda por ciudad**: Encuentra el clima en cualquier ubicación
- **Datos completos**: Temperatura, humedad, velocidad del viento, sensación térmica
- **Pronóstico extendido**: 4 días de pronóstico meteorológico
- **Iconos descriptivos**: Representación visual de las condiciones climáticas

### 🔍 Búsqueda Global
- **Búsqueda unificada**: Encuentra proyectos, tareas y aplicaciones rápidamente
- **Resultados inteligentes**: Filtra por todos los elementos del sistema
- **Acceso rápido**: Abre directamente lo que buscas

## 🛠️ Tecnologías Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Iconos**: Font Awesome 6.4.0
- **Fuentes**: Segoe UI (sistema)
- **Almacenamiento**: LocalStorage para persistencia de datos
- **APIs Externas**:
  - Open-Meteo API (clima)
  - Nominatim/OpenStreetMap (geocodificación)

## 🚀 Puesta en Marcha

### Prerrequisitos

Para ejecutar MiauDo correctamente, necesitas los siguientes componentes:

#### 1. Backend de Autenticación
MiauDo requiere un servidor backend para gestionar la autenticación de usuarios:

```bash
# Clonar el repositorio del backend
git clone https://github.com/anth1106/MiauDoLogin.git
cd MiauDoLogin

# Seguir las instrucciones de instalación del repositorio backend
```

**Características del Backend:**
- API REST para gestión de usuarios
- Cifrado de credenciales con BCrypt
- Endpoints para login y registro
- Base de datos de usuarios

#### 2. Extensión CORS
Debes tener habilitada la extensión CORS en tu navegador o configurar el backend para permitir requests desde el frontend.

**Opción recomendada:** Instalar una extensión CORS para desarrollo como "CORS Unblock" o configurar los headers apropiados en el backend.

#### 3. Servidor Web Local
Puedes usar cualquier servidor web estático. Algunas opciones:

**Con Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Con Node.js:**
```bash
npx http-server
```

**Con PHP:**
```bash
php -S localhost:8000
```

### Instalación y Ejecución

1. **Clona el repositorio:**
```bash
git clone https://github.com/Beacm/MiauDoProductivity.git
cd miaudo
```

2. **Asegúrate de que el backend esté ejecutándose**
```bash
# En el directorio del backend
npm start
# El backend debería estar en http://localhost:8080
```
<details>
<summary>Si no funciona...</summary>
Si no funciona con el comando anterior, ejecutar con un programa externo como intelliJ, netbeans, eclipse...
</details>

4. **Inicia el servidor web frontend:**
```bash
# En el directorio de MiauDo
python -m http.server 3000
```

4. **Abre tu navegador:**
```
http://localhost:3000
```

5. **Credenciales de prueba (si estás usando el backend de desarrollo):**
   - Usuario: `bea`
   - Contraseña: `be4rul3s`

## 📁 Estructura del Proyecto

```
miaudo/
├── index.html              # Aplicación principal
├── login.html             # Página de inicio de sesión
├── css/
│   ├── variables.css      # Variables CSS personalizadas
│   ├── style.css          # Estilos principales
│   └── login.css          # Estilos específicos del login
├── js/
│   ├── app.js             # Inicialización de la aplicación
│   ├── utils.js           # Utilidades y estado global
│   ├── windowManager.js   # Gestión de ventanas
│   ├── projectManager.js  # Gestión de proyectos y tareas
│   ├── calendarManager.js # Gestión del calendario
│   ├── pomodoroManager.js # Temporizador Pomodoro
│   ├── calculatorManager.js # Calculadora
│   ├── musicManager.js    # Reproductor de música
│   ├── weatherManager.js  # Gestión del clima
│   ├── searchManager.js   # Búsqueda global
│   └── login.js           # Funcionalidad de login
├── img/
│   └── logoMiauDo.png     # Logo de la aplicación
└── README.md              # Este archivo
```

## 🎯 Uso de la Aplicación

### Primeros Pasos
1. **Inicia sesión** con tus credenciales
2. **Explora el escritorio** - Haz doble clic en cualquier icono para abrir la aplicación
3. **Crea tu primer proyecto** desde la aplicación de Proyectos
4. **Organiza tus tareas** utilizando el sistema de proyectos, tareas y subtareas

### Consejos de Productividad
- 🎯 Usa el temporizador Pomodoro para mantener el enfoque
- 📅 Revisa tu calendario diariamente para planificar
- 🏷️ Asigna colores a proyectos relacionados
- 🔍 Usa la búsqueda global para encontrar rápidamente lo que necesitas

## 🔧 Personalización

Puedes personalizar MiauDo modificando las variables CSS en `css/variables.css`:

```css
:root {
    --primary-gradient: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
    --taskbar-color: rgba(255, 255, 255, 0.8);
    --window-bg: rgba(255, 255, 255, 0.9);
    /* ... más variables */
}
```

## 📝 Licencia

Este proyecto está bajo la Licencia MIT - ver el archivo [LICENSE](LICENSE) para más detalles.

## 🐛 Reportar Problemas

Si encuentras algún problema, por favor abre un issue en GitHub con:
- Descripción detallada del problema
- Pasos para reproducirlo
- Capturas de pantalla (si aplica)
- Información de tu entorno (navegador, sistema operativo)

## 🌟 Características Futuras

- Sincronización en la nube
- Modo oscuro
- Notificaciones del sistema
- Exportación de datos
- Temas personalizables
- Aplicación móvil
- Implementación con google
- etc!

---

**¡Organiza tu productividad con estilo!** 🐱

*Desarrollado con ❤️ para ayudar a mantener el enfoque y la organización*
