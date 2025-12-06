FROM node:18

# Use non-root user
RUN useradd -m appuser
USER appuser

WORKDIR /app
COPY . .
RUN npm install --omit=dev

CMD ["node", "server.js"]
