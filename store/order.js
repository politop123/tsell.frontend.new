import {ref} from "vue";
import {defineStore} from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useOrderStore = defineStore('order', () => {

    const order = ref({});
    const orders = ref([]);

    async function findOne(params) {

        const config = useRuntimeConfig();
        const fingerPrintStore = useFingerPrintStore();

        return axios.get(`${config.public.API_URL}/sell-front/order/${params.orderReference}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
            },
        }).then((response) => {
            order.value = response.data;
        });
    }

    async function findMyOrders(params) {

        const config = useRuntimeConfig();

        return axios.get(`${config.public.API_URL}/sell-front/event-client-tickets/${params.eventReference}/${params.clientToken}`).then((response) => {
            orders.value = response.data;
        });
    }

    async function getDownloadUrl(params) {

        const config = useRuntimeConfig();

        return axios.get(`${config.public.API_URL}/sell-front/download-ticket/${params.id}`);
    }

    async function getDownloadMergeUrl(params) {

        const config = useRuntimeConfig();

        return axios.get(`${config.public.API_URL}/sell-front/download-merged/${params.id}`);
    }

    function getMyOrders() {

        return orders.value
    }


    async function createOrder(params) {

        const config = useRuntimeConfig();

        return axios.post(`${config.public.API_URL}/sell-front/create-order`, params, {
            'Client-Token': params.client_token,
        });
    }

    async function checkPromoCode(params) {

        const config = useRuntimeConfig();
        const fingerPrintStore = useFingerPrintStore();

        return axios.get(
            `${config.public.API_URL}/sell-front/promo/${params.event_reference}/${params.client_token}/${encodeURIComponent(params.promo_code)}`,
            {
                headers: {
                    'Visitor-Id': fingerPrintStore.getFingerprint(),
                    'Client-Token': params.client_token,
                },
            }
        ).then((response) => {
            return response.data;
        });
    }

    function getOne() {
        return order.value;
    }

    return {
        checkPromoCode,
        createOrder,
        findOne,
        getOne,
        getDownloadUrl,
        getDownloadMergeUrl,
        findMyOrders,
        getMyOrders,
    };
});
