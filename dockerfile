FROM node:24-alpine

WORKDIR /app

COPY package*.json

Run npm ci

COPY ..

EXPOSE 8080

CMD ["npm","start"]