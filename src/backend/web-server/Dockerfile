FROM node:latest

WORKDIR /usr/src/app

COPY package*.json ./

RUN npm install
RUN npm install jsonwebtoken

COPY . .

ENV STORAGE_HOST=server
ENV STORAGE_PORT=3000

EXPOSE 8080

CMD ["node", "app.js"]
