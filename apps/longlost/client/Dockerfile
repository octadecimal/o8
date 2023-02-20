FROM node:16 AS BUILD_IMAGE
LABEL maintainer "Dylan Heyes <dylanh@gmail.com>"

# Copy.
WORKDIR /usr/src/app
COPY . .

# Install.
RUN yarn --frozen-lockfile

# Build.
RUN yarn nx build longlost-client --prod

#------------------------------------------------------------------------------

FROM nginx:1.23.3
LABEL maintainer "Dylan Heyes <dylanh@gmail.com>"

# Copy.
COPY apps/longlost/client/default.conf.template /etc/nginx/conf.d/default.conf.template
COPY apps/longlost/client/nginx.conf /etc/nginx/nginx.conf
COPY --from=BUILD_IMAGE /usr/src/app/dist/apps/longlost/client /usr/share/nginx/html

# Run
CMD /bin/bash -c "envsubst '\$PORT' < /etc/nginx/conf.d/default.conf.template > /etc/nginx/conf.d/default.conf" && nginx -g 'daemon off;'