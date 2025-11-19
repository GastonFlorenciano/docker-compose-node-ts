# Imagen base
FROM node:20-alpine

# Crear directorio dentro del contenedor
WORKDIR /app

# Copiar package.json y package-lock.json
COPY package*.json ./

# Instalar dependencias
RUN npm install

# Copiar código del proyecto
COPY . .

# Compilar TypeScript
RUN npm run build

# Exponer el puerto del servidor
EXPOSE 3000

# Comando de inicio
CMD ["npm", "start"]
