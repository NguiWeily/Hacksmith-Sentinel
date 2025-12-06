FROM node:18
USER root
ADD credentials.txt /etc/credentials.txt
RUN echo "AWS_SECRET_KEY=hardcodedsecret" > /tmp/secrets.env
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "server.js"]
