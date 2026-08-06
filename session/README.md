# JWT POC

API para un POC usando JWT

Minimal Spring Boot project demonstrating stateless JWT authentication.

## Run

```bash
mvn spring-boot:run
```

Server starts on `http://localhost:8080`.
:
a `/auth/login` endpoint that returns a signed access token, and a
`/auth/logout` endpoint that invalidates it via an in-memory blacklist
Two hardcoded users (see `AppUserDetailsService`):
- `alice` / `password123` (ROLE_USER)
- `admin` / `adminpass` (ROLE_ADMIN)

## Try with curl

**1. Log in and capture the token:**
```bash
TOKEN=$(curl -s -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"password123"}' | python3 -c "import sys,json; print(json.load(sys.stdin)['token'])")

echo $TOKEN
```

**2. Use the token to log out:**
```bash
curl -i -X POST http://localhost:8080/auth/logout \
  -H "Authorization: Bearer $TOKEN"
```
Expect `204 No Content`.

**3. Try to log out again with the same token:**
```bash
curl -i -X POST http://localhost:8080/auth/logout \
  -H "Authorization: Bearer $TOKEN"
```
Expect `401 Unauthorized` — the token is now blacklisted, even though its
signature and expiry are still technically valid. This is the deny-list
approach to revocation discussed in the theory.

**4. Bad credentials:**
```bash
curl -i -X POST http://localhost:8080/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"alice","password":"wrong"}'
```
Expect `401 Unauthorized`.

## What's simplified here on purpose

- **No refresh token yet** — the access token expires in 15 minutes
  (`jwt.expiration-ms`) and the user just has to log in again. A refresh
  token is a natural next addition.
- **Hardcoded users** — `AppUserDetailsService` stands in for a real user
  table; swapping it for a JPA-backed implementation later doesn't require
  touching anything else in the security config.
- **In-memory blacklist** — cleared on restart and not shared across
  instances. A real deployment would use Redis with a TTL matching the
  token's expiry.
- **No protected "business" endpoint yet** — `/auth/logout` is currently
  the only endpoint that proves the filter works, since it requires a
  valid token to reach. A `/api/...` resource endpoint would be a good
  next step to actually exercise authorization (roles/authorities).

## Where the theory maps to code

| Concept | Class |
|---|---|
| Verifies credentials (reused from session-based auth) | `AuthenticationManager`, `AppUserDetailsService`, `PasswordEncoder` |
| Builds/signs/parses the token | `JwtService` |
| Runs per-request, rebuilds `SecurityContext` from the token | `JwtAuthenticationFilter` |
| `SessionCreationPolicy.STATELESS` wiring | `SecurityConfig` |
| Revocation workaround (JWT's weak spot) | `TokenBlacklistService` |




## Estructura del código

### Código de configuración / util
Las siguientes carpetas son para configuración
```
auth
├── jwt                # Configuración de JWT
└── users              # Gestión de usuarios

common
├── config
│   ├── advice         # Manejo global de excepciones
│   ├── env            # Configuración del archivo .env
│   ├── files          # Configuración para subida de archivos (cloud/local)
│   └── web            # Configuraciones web (CORS, MVC, etc.)
│
├── enums              # Enums globales del sistema
├── exceptions         # Excepciones globales
├── models             # Modelos compartidos
└── utils              # Utilidades (correo, archivos, helpers)

```

### Estructura general de la carpeta de ejemplo
La carpeta de ejemplo sigue una estructura definida para que el proyecto esté ordenado.
Se recomienda copiarla y por cada entidad en la base de datos se cambie el nombre de `Model` por
el de la entidad que representa
```
example
├── controllers
│
├── dtos
│   ├── request
│   └── response
│
├── enums                      # Opcional
├── mappers
├── models
├── repositories
│
└── services
    ├── ModelService.java      # Interfaz
    └── ModelServiceImpl.java  # Implementación
```

### Clase Auditor
Hay una clase especial llamada Auditor que contiene atributos comunes en la base de datos,
se recomienda que se incluyan en todas las entidades dichos atributos.

```java
private Integer id;
private LocalDateTime createdAt;
private LocalDateTime updatedAt;
private LocalDateTime deletedAt;
private LocalDateTime deactivateAt;
```

## Autenticación

### Endpoints sin autenticación
Por defecto todos los endpoints validan de que exista el jwt. Si se necesita un endpoint público,
se tiene un archivo donde se deben especificar estos, dicho archivo es:

```
commom.enums.PublicEndpointsEnum
```

### Obtener username del jwt
Ya se tiene configurada la autenticación, para saber el username del
user logueado usa el siguiente comando:

```java
SecurityContextHolder.getContext().getAuthentication().getName();
```

## Configuración de archivo de entorno .env

Ejemplo de archivo de entorno.<br>
*Nota algunas propiedades pueden cambiar dependiendo de las registradas en el archivo
.properties y de la configuración en el código*

```
# =========================
# APP
# =========================
SERVER_PORT=8080

# =========================
# DATABASE 
# =========================
DB_HOST=localhost
DB_NAME=backend_db
DB_USERNAME=postgres
DB_PASSWORD=postgres

# =========================
# FRONTEND / BACKEND
# =========================
FRONTEND_ORIGIN=http://localhost:3000
BACKEND_ORIGIN=http://localhost:8080

# =========================
# JWT
# =========================
JWT_SECRET=your_super_secret_key_here
JWT_REFRESH_SECRET=your_refresh_secret_key_here

# =========================
# EMAIL
# =========================
EMAIL_USERNAME=your_email@gmail.com
EMAIL_PASSWORD=your_email_password_or_app_password

# =========================
# EVIDENCIAS
# =========================
PATH_TO_EVIDENCE_STORAGE=/tmp/learn_flow_evidence
```

## Inicializar el servidor
Para ejecutar la aplicación en el entorno local desde el código del repositorio se debe:
1. Crear la base de datos, en PostgreSQL por ejemplo `CREATE DATABASE learn_flow_db;`
2. Crear el archivo .env en la raíz del proyecto y configurar sus variables (seguir la plantilla anterior)
3. Ejecutar:

```
mvn spring-boot:rum
```

## Pruebas

|                          | Command                                              |
|--------------------------|------------------------------------------------------|
| Run all tests            | `mvn test`                                           |
| Clean and run all tests  | `mvn clean test` (removes old build files first)     |
| Run a specific class     | `mvn -Dtest=ClassName test`                          |
| Run a single method      | `mvn -Dtest=ClassName#methodName test`               |
| Run all tests in package | `mvn -Dtest="com.example.package.*" test`            |
| Run multiple classes     | `mvn -Dtest=Class1,Class2 test`                      |
| Skip tests               | `mvn install -DskipTests` (Compiles but doesn't run) |
| Skip compilation & tests | `mvn install -Dmaven.test.skip=true`                 |

---

### Documentación Swagger

Con el servidor corriendo, la documentación interactiva está en:

```
http://localhost:8080/swagger-ui/index.html
```

Usa el botón **Authorize** en Swagger para ingresar el token JWT y ejecutar los endpoints directamente.

