# 🐘 Docker Compose CRUD - Nginx, PHP, PostgreSQL

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![PHP](https://img.shields.io/badge/PHP-8.3-777BB4.svg)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-336791.svg)
![Nginx](https://img.shields.io/badge/Nginx-Alpine-009639.svg)
![Docker](https://img.shields.io/badge/Docker-Compose-2496ED.svg)

## 📋 Descripción

Un stack completo y listo para producción con **Docker Compose** que incluye:

- **Nginx** - Servidor web
- **PHP 8.3-FPM** - Procesamiento backend
- **PostgreSQL 16** - Base de datos relacional

Incluye un **CRUD completo** de ejemplo para la gestión de usuarios con medidas de seguridad implementadas (prevención XSS, validación de datos, prepared statements).

## 🚀 Características

- ✅ CRUD completo (Crear, Leer, Actualizar, Eliminar)
- ✅ Comunicación frontend-backend mediante Fetch API
- ✅ Prevención de XSS (Cross-Site Scripting)
- ✅ Validación de datos en cliente y servidor
- ✅ Prepared Statements (seguridad contra SQL Injection)
- ✅ Healthchecks para todos los servicios
- ✅ Volumen persistente para PostgreSQL
- ✅ Configuración optimizada de Nginx
- ✅ Interfaz responsive con CSS moderno

## 📁 Estructura del Proyecto

```
.
├── db/
│   └── init.sql                    # Script de inicialización de BD
├── nginx/
│   └── conf.d/
│       └── default.conf            # Configuración de Nginx
├── php/
│   └── Dockerfile                  # Imagen personalizada de PHP
├── www/
│   └── crud/                       # Aplicación CRUD
│       ├── css/
│       │   └── style.css          # Estilos CSS
│       ├── js/
│       │   └── main.js            # Lógica frontend
│       ├── php/
│       │   ├── config.php          # Configuración y conexión BD
│       │   ├── get_users.php       # Leer usuarios
│       │   ├── create_user.php     # Crear usuario
│       │   ├── update_user.php     # Actualizar usuario
│       │   └── delete_user.php     # Eliminar usuario
│       └── index.html              # Interfaz principal
├── docker-compose.yml              # Orquestación de servicios
└── README.md                       # Documentación
```

## 🔧 Requisitos Previos

- [Docker](https://docs.docker.com/get-docker/) (versión 20.10+)
- [Docker Compose](https://docs.docker.com/compose/install/) (versión 2.0+)
- Git (opcional, para clonar el repositorio)

## 🏗️ Instalación y Configuración

### 1. Clonar el repositorio

```bash
git clone https://github.com/SolimanHub/docker-crud-nginx-php-postgres.git
cd docker-crud-nginx-php-postgres
```

### 2. Construir y levantar los contenedores

```bash
# Levantar todos los servicios
docker compose up -d

# Verificar el estado
docker compose ps

# Ver logs en tiempo real
docker compose logs -f
```

### 3. Acceder a la aplicación

Abre tu navegador y visita: `http://localhost/curd/`

### 4. Datos de prueba iniciales

El sistema se inicializa automáticamente con 3 usuarios de ejemplo:

| ID | Nick       | Tipo           |
|----|------------|----------------|
| 1  | admin      | Administrador  |
| 2  | moderador  | Moderador      |
| 3  | usuario    | Usuario        |

## 🛠️ Comandos Útiles

### Gestión de contenedores

```bash
# Levantar servicios
docker compose up -d

# Detener servicios (conserva datos)
docker compose stop

# Detener y eliminar contenedores
docker compose down

# Detener y eliminar contenedores + volúmenes (borra datos)
docker compose down -v

# Reconstruir imágenes
docker compose build --no-cache

# Reiniciar servicios
docker compose restart
```

### Acceso a servicios

```bash
# Acceder a PostgreSQL
docker compose exec db psql -U appuser -d appdb

# Acceder al contenedor PHP
docker compose exec php bash

# Acceder al contenedor Nginx
docker compose exec nginx sh

# Ejecutar comandos PHP
docker compose exec php php -v
```

### Mantenimiento de base de datos

```bash
# Hacer backup de la base de datos
docker compose exec db pg_dump -U appuser appdb > backup.sql

# Restaurar backup
cat backup.sql | docker compose exec -T db psql -U appuser appdb

# Ver logs de PostgreSQL
docker compose logs db
```

## 🔒 Seguridad Implementada

### Prevención XSS

```javascript
// Escapado automático de HTML en el frontend
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
```

### SQL Injection Prevention

```php
// Prepared Statements en todas las consultas
$stmt = $pdo->prepare("SELECT * FROM login WHERE nick = ?");
$stmt->execute([$nick]);
```

### Validación de datos

- Validación de tipos (solo 1, 2, 3)
- Unicidad del campo `nick`
- Sanitización de entradas

## 🔧 Personalización

### Cambiar credenciales de base de datos

Edita `docker-compose.yml`:

```yaml
environment:
  - POSTGRES_DB=tu_base_datos
  - POSTGRES_USER=tu_usuario
  - POSTGRES_PASSWORD=tu_contraseña_segura
```

### Cambiar puerto de Nginx

```yaml
ports:
  - "8080:80"  # Cambia a cualquier puerto disponible
```

### Agregar nuevas tablas

1. Crea un nuevo archivo SQL en `db/`
2. O modifica `db/init.sql`
3. Recrea el volumen: `docker compose down -v && docker compose up -d`

## 🧪 Testing

### Probar la API manualmente

```bash
# Obtener todos los usuarios
curl http://localhost/crud/php/get_users.php

# Crear usuario
curl -X POST http://localhost/crud/php/create_user.php \
  -H "Content-Type: application/json" \
  -d '{"nick":"test","type":1}'

# Actualizar usuario
curl -X PUT http://localhost/crud/php/update_user.php \
  -H "Content-Type: application/json" \
  -d '{"id":1,"nick":"admin2","type":2}'

# Eliminar usuario
curl -X DELETE http://localhost/crud/php/delete_user.php \
  -H "Content-Type: application/json" \
  -d '{"id":1}'
```

## 📊 Variables de Entorno

| Variable | Descripción | Valor por defecto |
|----------|-------------|-------------------|
| `POSTGRES_HOST` | Host de PostgreSQL | `db` |
| `POSTGRES_DB` | Nombre de la base de datos | `appdb` |
| `POSTGRES_USER` | Usuario de BD | `appuser` |
| `POSTGRES_PASSWORD` | Contraseña de BD | `securepass123` |

## 🐛 Solución de Problemas Comunes

### Error: "relation 'login' does not exist"

```bash
# Solución: Recrear el volumen
docker compose down -v
docker compose up -d
```

### Error: "Connection refused" (PHP no conecta a PostgreSQL)

```bash
# Verificar que PostgreSQL esté saludable
docker compose ps

# Reiniciar servicios
docker compose restart
```

### Puerto 80 ya está en uso

```bash
# Cambiar el puerto en docker-compose.yml
ports:
  - "8080:80"  # Cambia 80 por 8080
```

## 📈 Escalado y Producción

### Para entornos de producción:

1. **Cambiar credenciales por defecto**
2. **Configurar HTTPS** con Let's Encrypt
3. **Limitar CORS** a dominios específicos
4. **Configurar backups automáticos**
5. **Implementar rate limiting**
6. **Usar variables de entorno seguras**

### Configuración CORS para producción:

```php
// En config.php
$allowed_origins = ['https://tudominio.com'];
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if (in_array($origin, $allowed_origins)) {
    header("Access-Control-Allow-Origin: $origin");
}
```

---

⭐️ **No olvides darle una estrella al proyecto si te fue útil!**
