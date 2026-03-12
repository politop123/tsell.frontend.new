import { ref } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useTelegramStore = defineStore('telegram', () => {

    const config = useRuntimeConfig();

    const fingerPrintStore = useFingerPrintStore();

    async function setChatId(params) {
        return await axios.post(`${config.public.API_URL}/sell-front/telegram-hook/${params.event_reference}/${params.client_token}/${params.chat_id}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint()
            },
        });
    }

    return { setChatId };
});
