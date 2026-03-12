import { ref } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useOneSignalStore = defineStore('one_signal', () => {

    const config = useRuntimeConfig();

    const fingerPrintStore = useFingerPrintStore();

    async function setClientId(params) {
        return await axios.post(`${config.public.API_URL}/sell-front/one-signal-hook/${params.event_reference}/${params.client_token}/${params.one_signal_client_id}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint()
            },
        });
    }

    return { setClientId };
});
