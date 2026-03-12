import FingerprintJS from '@fingerprintjs/fingerprintjs'
import {useFingerPrintStore} from "~/store/fingerprint";

export default defineNuxtPlugin(async (nuxtApp) => {
    if (process.server) return

    //@ts-ignore
    const fp = await FingerprintJS.load({ region: "eu" })
    const result = await fp.get()

    const store = useFingerPrintStore();
    store.setFingerprint(result.visitorId);

    nuxtApp.provide('fingerprint', result.visitorId)
})
