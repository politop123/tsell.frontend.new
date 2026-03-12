import { ref } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useCartStore = defineStore('cart', () => {
    const cartGrouped = ref({});
    const cartSum = ref(0);
    const expiredAt = ref(0);
    const cartTariffLoader = ref({});
    const cartItems = ref([]);

    const config = useRuntimeConfig();
    const fingerPrintStore = useFingerPrintStore();

    async function addToCart(params) {
        return axios.post(`${config.public.API_URL}/sell-front/cart`, params, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
                'Client-Token': params.client_token,
            },
        });
    }

    async function removeFromCart(params) {
        return axios.delete(`${config.public.API_URL}/sell-front/cart`, {
            data: params,
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
                'Client-Token': params.client_token,
            },
        });
    }

    async function requestCurrentCart(params) {
        axios.get(`${config.public.API_URL}/sell-front/cart/${params.event_reference}/${params.client_token}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
                'Client-Token': params.client_token,
            },
        })
            .then((response) => {
                const data = response.data;
                let sum = 0;
                let groupedCountByReference = {};
                let itemsList = [];

                if (data && data.items) {
                    expiredAt.value = data.expired_at;

                    data.items.forEach((item) => {
                        const ref = item.tariff.reference;

                        if (!groupedCountByReference[ref]) {
                            groupedCountByReference[ref] = 1;
                        } else {
                            groupedCountByReference[ref]++;
                        }

                        sum += parseInt(item.price);
                    });

                    itemsList = Object.keys(groupedCountByReference).map(ref => {
                        const item = data.items.find(i => i.tariff.reference === ref);
                        return {
                            title: item.tariff.title,
                            reference: ref,
                            price: item.price,
                            quantity: groupedCountByReference[ref]
                        };
                    });
                }

                cartSum.value = sum;
                cartGrouped.value = groupedCountByReference;
                cartItems.value = itemsList;
            });
    }

    function getTotalSum() {
        return cartSum.value;
    }

    function getTariffQty(tariffReference) {
        return cartGrouped.value[tariffReference] || 0;
    }

    function getExpiredAt() {
        return expiredAt.value;
    }

    function syncExpiredCart(params) {
        /*cartGrouped.value = {};
        cartSum.value = 0;
        expiredAt.value = 0;*/
        //return GqlSyncExpiredCart(params);
    }

    function addTariffCartLoader(tariff_reference) {
        cartTariffLoader.value[tariff_reference] = true;
    }

    function removeTariffCartLoader(tariff_reference) {
        cartTariffLoader.value[tariff_reference] = false;
    }

    function cartTariffLoaderExist(tariff_reference) {
        return cartTariffLoader.value[tariff_reference] === true;
    }

    function getCartItems() {
        return cartItems.value;
    }

    return {
        addToCart,
        removeFromCart,
        requestCurrentCart,
        getTotalSum,
        getTariffQty,
        getExpiredAt,
        syncExpiredCart,
        addTariffCartLoader,
        removeTariffCartLoader,
        cartTariffLoaderExist,
        getCartItems,
    };
});
