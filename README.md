# Node + TypeScript + MongoDB con Docker

## 1️⃣ Configuración

Crear `.env` en la raíz:
```bash
PORT=3000
MONGO_URI=mongodb://root:example@db:27017/miapp
```

> ⚠️ `.env` en `.gitignore`.

## 2️⃣ Levantar servidor

```bash
# Construir y levantar contenedores
docker-compose up --build

# Verificar contenedores corriendo
docker ps
```

## 3️⃣ Probar endpoints

`GET /users`
`POST /users`
```bash
{
  "nombre": "Juan",
  "email": "juan@mail.com",
  "edad": 30
}
```
## 4️⃣ Comandos útiles
``` bash
# Levantar en segundo plano
docker-compose up -d

# Parar contenedores
docker-compose down

# Reconstruir
docker-compose up --build
```