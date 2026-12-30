FROM node:24-alpine

WORKDIR /app

COPY . .

USER node

CMD ["node", "3-Modulo-III-Javascript/1-Mapas-e-Conjuntos-com-JavaScript/2-Set/script.js"]
