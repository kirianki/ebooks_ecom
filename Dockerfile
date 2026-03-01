FROM node:20-alpine

WORKDIR /app

# Copy package files
COPY package*.json ./

# Copy prisma schema and config needed for postinstall
COPY prisma ./prisma/
COPY prisma.config.ts* ./ 

# Install dependencies - this triggers postinstall: prisma generate
RUN npm install

# Copy the rest of the application
COPY . .

EXPOSE 3000

# dev script also runs prisma generate to be safe with volumes
CMD ["npm", "run", "dev"]
