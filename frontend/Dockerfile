FROM node:22-alpine

WORKDIR /app

# Variables de entorno para producción
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0

# Copiar manifiestos e instalar solo dependencias de producción
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

# Copiar el build ya generado y los archivos estáticos
COPY .next ./.next
COPY public ./public

# Usuario no root por seguridad
USER node

EXPOSE 3000

CMD ["npm", "run", "start"]