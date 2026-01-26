FROM node:lts-alpine

WORKDIR /app

RUN apk add --no-cache bash

COPY package*.json ./
RUN npm ci && npm cache clean --force

COPY . .

EXPOSE 8081

CMD ["npx", "expo", "start", "--lan"]