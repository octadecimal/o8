FROM docker.io/node:lts-alpine

WORKDIR /app

RUN addgroup --system game-longlost-server && \
          adduser --system -G game-longlost-server game-longlost-server

COPY dist/apps/game/longlost/server dist
RUN chown -R game-longlost-server:game-longlost-server .

CMD [ "node", "dist" ]