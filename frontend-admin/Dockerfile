FROM node:20-bookworm

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .

EXPOSE 8101

CMD ["npm", "run", "start", "--", "--host", "0.0.0.0", "--port", "8101"]
