import { ref } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useClientAuthStore = defineStore('client_auth', () => {
    const WS = ref(null);
    const auth_token = ref(null);
    const client_id = ref(null);

    const config = useRuntimeConfig();
    const fingerPrintStore = useFingerPrintStore();

    function getToken(reference) {
        return localStorage.getItem(`${reference}_auth_token`) ?? auth_token.value;
    }

    function getClientId(reference) {
        return localStorage.getItem(`${reference}_client_id`) ?? client_id.value;
    }

    function setToken(token, reference) {
        auth_token.value = token;
        localStorage.setItem(`${reference}_auth_token`, token);
    }

    function setClientId(id, reference) {
        client_id.value = id;
        localStorage.setItem(`${reference}_client_id`, id);
    }

    async function requestToken(params) {
        return await axios.get(`${config.public.API_URL}/sell-front/event/${params.event_reference}/token`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
            },
        });
    }

    return { getToken, requestToken, setToken, setClientId, getClientId};
});
