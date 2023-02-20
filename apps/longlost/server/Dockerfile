FROM node:16 AS BUILD_IMAGE
LABEL maintainer "Dylan Heyes <dylanh@gmail.com>"

# Copy.
WORKDIR /usr/src/app
COPY . .

# Install.
RUN yarn --frozen-lockfile

# Build.
RUN yarn nx build longlost-server --prod --externalDependencies=none --optimization --no-sourceMap

#------------------------------------------------------------------------------

FROM node:16-alpine
LABEL maintainer "Dylan Heyes <dylanh@gmail.com>"

# Copy.
COPY --from=BUILD_IMAGE /usr/src/app/dist/apps/longlost/server ./dist/apps/longlost/server/

# Run
EXPOSE 3333
CMD ["node", "./dist/apps/longlost/server/main.js"]