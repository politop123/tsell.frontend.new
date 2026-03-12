import {ref} from "vue";
import {defineStore} from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useThemeStore = defineStore('theme', () => {

    const theme = ref({});
    const pageLoader = ref(true);

    const fingerPrintStore = useFingerPrintStore();

    async function findOne(params) {

        const config = useRuntimeConfig();

        return axios.get(`${config.public.API_URL}/sell-front/theme/${params.eventReference}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
            },
        }).then((response) => {
            theme.value = response.data;
            setTimeout(() => {
                pageLoader.value = false;
            }, 1500);
        })
    }

    function getLogo() {
        if(theme.value) {
            if(theme.value.logo) {
                return theme.value.logo;
            }
        }

        return '/default_logo.webp'
    }

    function getLanguage() {
        if(theme.value) {
            if(theme.value.language) {
                return theme.value.language;
            }
        }

        return 'en_US'
    }

    return {
        findOne,
        getLogo,
        getLanguage,
        pageLoader,
    };
});
