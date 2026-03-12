export default defineNuxtConfig({
    compatibilityDate: '2024-04-03',
    plugins: [
        "~/plugins/loader.client.ts",
        '~/plugins/fingerprint.ts',
        '~/plugins/openreplay.ts',
    ],

    devtools: {
        enabled: true,
        timeline: {
            enabled: true
        }
    },

    modules: [
        "@pinia/nuxt",
        '@nuxt/ui',
        '@nuxtjs/tailwindcss',
        '@nuxt/image',
        '@nuxtjs/color-mode',
        'nuxt-icon',
        '@vee-validate/nuxt',
        'nuxt-gtag',
        '@nuxtjs/i18n'
    ],

    gtag: {
        id: ''
    },

    i18n: {
        locales: [
            {code: 'en_US', iso: 'en_US'},
            {code: 'uk_UA', iso: 'uk_UA'},
            {code: 'md_RO', iso: 'md_RO'}
        ],
        defaultLocale: 'en_US',
    },

    css: ["~/assets/main.css"],
    ssr: false,

    runtimeConfig: {
        public: {
            API_URL: process.env.API_URL,
            API_V3_URL: process.env.API_V3_URL,
            ONE_SIGNAL_APP_ID: process.env.ONE_SIGNAL_APP_ID,
            SSE_URL: process.env.SSE_URL,
            SSE_TOKEN: process.env.SSE_TOKEN,
            SUPPORT_BOT_URL: process.env.SUPPORT_BOT_URL,
            SELL_BOT_URL: process.env.SELL_BOT_URL,
            OPEN_REPLAY_PROJECT_KEY: process.env.OPEN_REPLAY_PROJECT_KEY
        },
    },

    app: {
        head: {
            title: 'Купити квиток',
            meta: [
                {name: 'viewport', content: 'width=device-width, initial-scale=1'},
                {name: 'description', content: 'Швидка купівля квитка на бажану подію.'}
            ],
            script: [
                {
                    src: 'https://telegram.org/js/telegram-web-app.js',
                    defer: true
                }
            ]
        }
    },
    sourcemap: {
        client: 'hidden'
    }
})
