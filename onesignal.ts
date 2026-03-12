{
  "name": "nuxt-app",
  "private": true,
  "type": "module",
  "scripts": {
    "build": "nuxt build",
    "build_dev": "nuxt generate --dotenv .env.dev",
    "build_production": "nuxt generate --dotenv .env.production ",
    "dev": "nuxt dev --host 0.0.0.0",
    "generate": "nuxt generate",
    "preview": "nuxt preview",
    "postinstall": "nuxt prepare"
  },
  "dependencies": {
    "@fingerprintjs/fingerprintjs": "^4.6.1",
    "@nuxt/image": "^1.7.1",
    "@nuxt/ui": "^2.18.4",
    "@nuxtjs/color-mode": "^3.4.4",
    "@nuxtjs/i18n": "^8.5.5",
    "@nuxtjs/tailwindcss": "^6.12.1",
    "@onesignal/onesignal-vue3": "^2.2.0",
    "@openreplay/tracker": "^16.4.2",
    "@pinia/nuxt": "^0.5.3",
    "@vee-validate/nuxt": "^4.13.2",
    "axios": "^1.7.4",
    "graphql": "^16.9.0",
    "graphql-tag": "^2.12.6",
    "graphql-ws": "^5.16.0",
    "http-server": "^14.1.1",
    "maska": "^3.0.4",
    "nuxi": "^3.13.0",
    "nuxt": "^3.12.4",
    "nuxt-graphql-client": "^0.2.20-edge.20ba070",
    "nuxt-gtag": "^3.0.1",
    "nuxt-icon": "^1.0.0-beta.7",
    "pinia": "^2.2.2",
    "uuid": "^11.1.0",
    "vue": "latest",
    "vue-tg": "^0.8.0",
    "yup": "^1.4.0"
  },
  "devDependencies": {
    "@iconify-json/material-symbols": "^1.1.89",
    "@nuxt/icon": "^1.5.0",
    "@types/bootstrap": "^5.2.10",
    "sass-embedded": "^1.77.8"
  },
  "overrides": {
    "@vercel/nft": "^0.27.4",
    "ofetch": "^1.4.0"
  }
}
