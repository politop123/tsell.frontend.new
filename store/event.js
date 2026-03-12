import { ref, computed } from "vue";
import { defineStore } from 'pinia';
import axios from "axios";
import {useFingerPrintStore} from "~/store/fingerprint.js";

export const useEventStore = defineStore('event', () => {
    const event = ref({});

    const config = useRuntimeConfig();
    const fingerPrintStore = useFingerPrintStore();

    async function findOne(params) {

        return axios.get(`${config.public.API_V3_URL}/sell-front/event/${params.eventReference}`, {
            headers: {
                'Visitor-Id': fingerPrintStore.getFingerprint(),
            },
        })
            .then((response) => {
                const data = response.data;
                event.value = data;
            });
    }

    function getOne() {
        return event.value;
    }
    const isSaleActive = computed(() => {
        const now = Date.now();
        return now >= event.value.sell_start_at && now <= event.value.sell_end_at;
    });
    const formattedSellStartAt = computed(() => {
        if (!event.value.sell_start_at) return null;
        return new Date(event.value.sell_start_at).toLocaleString();
    });
    const formattedSellEndAt = computed(() => {
        if (!event.value.sell_end_at) return null;
        return new Date(event.value.sell_end_at).toLocaleString();
    });
    const timeUntilSellStart = computed(() => {
        if (!event.value.sell_start_at) return null;
        const diff = event.value.sell_start_at - Date.now();
        return diff > 0 ? formatTime(diff) : null;
    });
    const timeUntilSellEnd = computed(() => {
        if (!event.value.sell_end_at) return null;
        const diff = event.value.sell_end_at - Date.now();
        return diff > 0 ? formatTime(diff) : null;
    });

    function formattedEventStart() {
        if (!event.value.start_at) return null;
        return new Date(event.value.start_at).toLocaleString(undefined, {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function formattedEventEnd() {
        if (!event.value.end_at) return null;
        return new Date(event.value.end_at).toLocaleString(undefined, {
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit"
        });
    }

    function isTariffSaleActive(reference) {
        const now = Date.now();
        if (!event.value.tariffs || event.value.tariffs.length === 0) {
            return false;
        }

        const tariff = event.value.tariffs.find(tariff => tariff.reference === reference);
        if (!tariff) {
            return false;
        }

        return now >= tariff.sell_start_at && now <= tariff.sell_end_at;
    }

    function formattedTariffSellStartAt(reference) {
        const tariff = event.value.tariffs?.find(tariff => tariff.reference === reference);
        if (!tariff || !tariff.sell_start_at) return null;
        return new Date(tariff.sell_start_at).toLocaleString();
    }

    function formattedTariffSellEndAt(reference) {
        const tariff = event.value.tariffs?.find(tariff => tariff.reference === reference);
        if (!tariff || !tariff.sell_end_at) return null;
        return new Date(tariff.sell_end_at).toLocaleString();
    }

    function timeUntilTariffSellStart(reference) {
        const tariff = event.value.tariffs?.find(tariff => tariff.reference === reference);
        if (!tariff || !tariff.sell_start_at) return null;

        const diff = tariff.sell_start_at - Date.now();
        return diff > 0 ? formatTime(diff) : null;
    }

    function timeUntilTariffSellEnd(reference) {
        const tariff = event.value.tariffs?.find(tariff => tariff.reference === reference);
        if (!tariff || !tariff.sell_end_at) return null;

        const diff = tariff.sell_end_at - Date.now();
        return diff > 0 ? formatTime(diff) : null;
    }

    function formatTime(milliseconds) {
        const totalSeconds = Math.floor(milliseconds / 1000);
        const days = Math.floor(totalSeconds / (24 * 3600));
        const hours = Math.floor((totalSeconds % (24 * 3600)) / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        return `${days}d ${hours}h ${minutes}m`;
    }

    function getGtmId() {
        return event.value?.ga_token;
    }

    return {
        findOne,
        getOne,
        isSaleActive,
        formattedSellStartAt,
        formattedSellEndAt,
        timeUntilSellStart,
        timeUntilSellEnd,
        formattedEventStart,
        formattedEventEnd,
        isTariffSaleActive,
        formattedTariffSellStartAt,
        formattedTariffSellEndAt,
        timeUntilTariffSellStart,
        timeUntilTariffSellEnd,
        getGtmId
    };
});
