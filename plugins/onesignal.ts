import { useOneSignal } from '@onesignal/onesignal-vue3'

export default defineNuxtPlugin((nuxtApp) => {

    if(import.meta.client) {

        const config = useRuntimeConfig();

        const appId = config.public.ONE_SIGNAL_APP_ID;

        if (!appId) {
            return
        }

        const OneSignal = useOneSignal()

        OneSignal.init({
            appId,
            allowLocalhostAsSecureOrigin: true
        })

        return {
            provide: {
                OneSignal
            }
        }
    }
})
