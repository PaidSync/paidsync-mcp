# Starts this repository's local help server over standard input and output.
# It answers questions from the files copied below. It needs no key and no network, and it never touches an ad account.
# The server that works on accounts is hosted by PaidSync.ai. Its address is in server.json.
FROM node:24-alpine
WORKDIR /app
COPY . .
USER node
ENTRYPOINT ["node", "help-server/server.mjs"]
