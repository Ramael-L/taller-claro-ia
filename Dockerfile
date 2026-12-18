FROM node:22-bookworm-slim
WORKDIR /app
COPY --chown=node:node docs ./docs
COPY --chown=node:node servidor.mjs openrouter.mjs ./
USER node
ENV HOST=0.0.0.0 PORT=3100
EXPOSE 3100
CMD ["node","servidor.mjs"]
